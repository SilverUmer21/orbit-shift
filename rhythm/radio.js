'use strict';
const $=s=>document.querySelector(s);
const canvas=$('canvas'),ctx=canvas.getContext('2d'), art=$('#art'), overlay=$('#overlay');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let song=0, mode='menu', audio, source, origin, notes, cursor, hits, combo, longest, perfect, errorSum, mistakes;
let swaps=[], last=-2, message='', lastTap=-1;
const buffers=new Map(), tau=2*Math.PI;
const store=(key,value)=>{
  try{if(value!==undefined)localStorage.setItem('radio-'+key,value);return Number(localStorage.getItem('radio-'+key))||0;}
  catch{return 0;}
};
$('input').value=store('delay');
function delay(){return Number($('input').value)/1000}
$('input').oninput=()=>{$('output').textContent=$('input').value+' ms';store('delay',$('input').value)};
$('input').oninput();
function select(i){
  song=(i+episodes.length)%episodes.length;
  const [name,genre,,tint,paper]=episodes[song];
  $('main').style.setProperty('--tint',tint);
  $('main').style.setProperty('--paper',paper);
  $('#number').textContent='Track 0'+(song+1)+' / 04';
  $('h1').textContent=name;
  $('#genre').textContent=genre+'  ·  '+route(song).length+' gates  ·  48s';
  art.innerHTML=landmark(Math.max(song-1,0),song===0);
  $('#start').textContent='PLAY';
  $('#hint').innerHTML='Tap anywhere as the plane reaches<br>each gold gate to switch orbits.';
}
function screen(next){
  mode=next;
  const menu=next==='menu'||next==='loading';
  $('#menu').hidden=$('#home').hidden=!menu;
  $('#pause').hidden=$('#hud').hidden=$('progress').hidden=next!=='run';
  overlay.hidden=menu||next==='run';
  $('label').hidden=next!=='timing';
  $('#kicker').textContent=menu?'Orbit Shift':'Orbit Radio  /  0'+(song+1);
  $('#title').textContent=menu?'Orbit Radio':episodes[song][0];
  for(const id of ['start','prev','next','timing'])$('#'+id).disabled=next==='loading';
}
function dialog(state,small,title,copy,action){
  screen(state);
  $('#caption').textContent=small;$('h2').textContent=title;
  $('#summary').textContent=copy;$('#again').textContent=action;
  $('#back').hidden=state==='timing';
}
function reset(){
  notes=route(song);cursor=hits=combo=longest=perfect=errorSum=mistakes=0;
  last=-2;message='';lastTap=-1;swaps=[];
}
function stop(){if(source){source.stop();source.disconnect();source=null}}
async function start(){
  if(mode==='loading')return;
  stop();screen('loading');$('#start').textContent='Loading…';
  try{
    audio??=new AudioContext({latencyHint:'interactive'});
    await audio.resume();
    if(!buffers.has(song)){
      const r=await fetch(episodes[song][2]);
      if(!r.ok)throw Error('Audio unavailable');
      buffers.set(song,await audio.decodeAudioData(await r.arrayBuffer()));
    }
    source=audio.createBufferSource();source.buffer=buffers.get(song);
    const gain=audio.createGain();gain.gain.value=song===0 ? .34 : .82;
    source.connect(gain).connect(audio.destination);
    reset();origin=audio.currentTime+.12;source.start(origin);
    screen('run');
    if(document.hidden)pauseRun();
  }catch(e){
    stop();screen('menu');$('#start').textContent='Try again';
    $('#hint').textContent='Audio could not load. Check your connection and try again.';
  }
}
// Convert the physical tap timestamp to audible song time, including output buffering.
function clock(stamp=performance.now()){
  const out=audio.getOutputTimestamp?.();
  const current=out?.performanceTime && Math.abs(performance.now()-out.performanceTime)<500 ?
    out.contextTime+(stamp-out.performanceTime)/1000 :
    audio.currentTime-(audio.outputLatency||0)+(stamp-performance.now())/1000;
  return current-origin-delay();
}
function pauseRun(){
  if(mode!=='run')return;
  audio.suspend();
  dialog('paused','Orbit Radio','Paused',episodes[song][0]+' · '+hits+' gates','Resume');
}
function end(){
  stop();
  const points=Math.max(0,Math.round(100*(hits*.7+perfect*.3-mistakes*.35)/notes.length));
  const best=Math.max(points,store('best'+song));store('best'+song,best);
  const mean=hits?Math.round(errorSum*1000/hits):0;
  const advice=Math.abs(mean)>30&&hits>=6?'\nAverage tap '+Math.abs(mean)+' ms '+(mean>0?'late':'early'):'';
  dialog('result',episodes[song][0]+'  /  Best '+best+'%',points+'% sync',
    hits+' of '+notes.length+' gates  ·  '+perfect+' perfect\nLongest streak '+longest+'  ·  '+mistakes+' extra taps'+advice,'↻  Retry');
}
function feedback(t,label){last=t;message=label}
function advance(t){
  while(cursor<notes.length&&t>notes[cursor]+windowSec){
    feedback(notes[cursor]+windowSec,'Miss');cursor++;combo=0;
  }
}
function tap(t){
  if(mode!=='run'||t<.5||t-lastTap<.125||cursor===notes.length)return;
  lastTap=t;advance(t);
  if(cursor===notes.length)return;
  const diff=t-notes[cursor];
  if(diff < -windowSec){combo=0;mistakes++;feedback(t,'Wait');return}
  const grade=judge(diff);
  if(grade==='Perfect')perfect++;
  feedback(t,grade);hits++;combo++;longest=Math.max(longest,combo);errorSum+=diff;
  swaps.push(t);cursor++;
}
canvas.onpointerdown=e=>{if(e.isPrimary&&e.button===0)tap(mode==='run'?clock(e.timeStamp):0)};
window.addEventListener('keydown',e=>{
  if(mode!=='run')return;
  if(e.code==='Escape')pauseRun();
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)tap(clock(e.timeStamp))}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRun()});
$('#pause').onclick=pauseRun;
$('#start').onclick=start;
$('#next').onclick=()=>select(song+1);
$('#prev').onclick=()=>select(song-1);
$('#back').onclick=()=>{stop();screen('menu');select(song)};
$('#timing').onclick=()=>dialog('timing','Headphones & speakers','Timing',
  'If your taps land late, move the slider right. Move left for early taps. Try 20 ms at a time.','Done');
$('#again').onclick=async()=>{
  if(mode==='paused'){await audio.resume();screen('run')}
  else if(mode==='timing')screen('menu');
  else start();
};

let w,h,dpr;
function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(3,devicePixelRatio);
  canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
}
new ResizeObserver(resize).observe(canvas);resize();
const angle=t=>t*tau/3-Math.PI/2;
function ring(radius,color,width=1,a=0,b=tau){
  ctx.beginPath();ctx.arc(0,0,radius,a,b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function poly(fill,...p){
  ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}
function star(x,y,r,color){
  poly(color,x,y-r,x+r*.29,y-r*.29,x+r,y,x+r*.29,y+r*.29,x,y+r,x-r*.29,y+r*.29,x-r,y,x-r*.29,y-r*.29);
}
function gate(dt,r,time){
  ctx.save();ctx.rotate(angle(time));ctx.globalAlpha=Math.min(1,(1.49-dt)*2.4);
  const close=Math.abs(dt)<=windowSec, c=close?'#fffbe0':'#ffca4b';
  const gap=close?14:7;
  ctx.fillStyle=close?'#ffe78799':'#ffc54b33';
  ctx.fillRect(r*.62,-gap,r*.44,gap*2);
  for(const x of [.61,1.07]){
    const sign=x<1?1:-1;
    ctx.save();ctx.translate(x*r,0);ctx.scale(sign,1);
    poly(c,-5,-11,9,0,-5,11,-1,0);poly('#e77940',-5,11,-1,0,9,0);ctx.restore();
  }
  ctx.translate(r*.84,0);
  star(0,0,close?12:7,c);
  if(dt>0)ring(8+Math.min(1,dt)*16,'#ffdf90',1.6);
  ctx.restore();
}
function lane(t){
  for(let i=swaps.length-1;i>=0;i--){
    const x=Math.min(1,(t-swaps[i])/.19);
    if(x>=0){const v=x*x*(3-2*x);return i%2?1-v:v}
  }
  return 0;
}
function draw(t,run){
  const paper=episodes[song][4],gold='#ffce59';
  const top=76,space=run?h-175:$('#menu').getBoundingClientRect().top-top;
  const r=Math.max(35,Math.min(w*.412,space*.416));
  const cy=run?h*.5:top+space*.5;
  const pulse=reduced.matches?0:Math.pow(1-(Math.max(0,t)%.75)/.75,4);
  art.style.top=cy+'px';art.style.width=(r*(run ? .94 : 1.12))+'px';
  art.style.transform='scale('+(1+.046*pulse)+')';
  ctx.clearRect(0,0,w,h);
  for(let i=1;i<25;i++){
    const x=w*((i*.618)%1),y=h*((i*.3823*i)%1);
    if(Math.hypot(x-w/2,y-cy)>r*1.18&&y>90&&y<(run?h*.84:top+space))
      star(x,y,i%4===0?4:2,i%3?'#ffefbe77':paper);
  }
  ctx.save();ctx.translate(w/2,cy);
  ctx.fillStyle='#061e2980';ctx.beginPath();ctx.arc(0,0,r*.57,0,tau);ctx.fill();
  ctx.setLineDash([2,5]);ring(r*.565,paper+'77',2);ctx.setLineDash([]);
  ring(r*.685,paper+'88',2);ring(r,paper+'88',2);
  for(let i=0;i<48;i++){
    ctx.rotate(tau/48);ctx.fillStyle=(i+1)%12?paper+'66':gold;
    ctx.fillRect(r*.97,-1,(i+1)%12?3:8,2);
  }
  if(run){
    for(let i=cursor;i<notes.length&&notes[i]-t<1.49;i++)gate(notes[i]-t,r,notes[i]);
  }else {
    const until=1.5-t%1.5;
    gate(until,r,t+until);
    const prev=t-(t%1.5);
    swaps=Math.floor(t/1.5)%2?[prev]:[prev-1.5,prev];
  }
  if(run&&!reduced.matches){
    for(const s of swaps.slice(-2)){
      const k=(t-s)/.48;if(k<0||k>1)continue;
      ctx.save();ctx.rotate(angle(s));ctx.translate(.84*r,0);ctx.globalAlpha=1-k;
      for(let j=0;j<9;j++){ctx.rotate(tau/9);star(10+k*36,0,5-k*3,j%2?paper:gold)}
      ctx.restore();
    }
  }
  for(let i=23;i>0;i--){
    const a=t-i*.014;
    ctx.save();ctx.rotate(angle(a));ctx.translate(r*(1-.315*lane(a)),0);
    ctx.globalAlpha=(24-i)/26;ctx.fillStyle=i%3?paper:gold;
    ctx.beginPath();ctx.arc(0,0,4-i*.14,0,tau);ctx.fill();ctx.restore();
  }
  ctx.rotate(angle(t));ctx.translate(r*(1-.315*lane(t)),0);
  ctx.rotate(Math.PI/2+Math.atan((lane(t+.01)-lane(t-.01))*7.5));
  const scale=Math.min(1.12,r/132);ctx.scale(scale,scale);
  poly('#07202c',-19,-13,24,2,-19,17,-11,2);
  poly('#fff7d9',-20,-15,24,0,-20,15,-11,0);
  poly('#ef7050',-11,0,24,0,-19,6);poly('#66cda8',-19,6,-11,0,-20,-15);
  ctx.restore();
  if(run){
    $('progress').value=Math.max(0,t);
    const active=t-last<.39;
    $('#feedback').textContent=active?message:t<1.5?'Tap at the gold gate':combo?combo+' ×':'Find the beat';
    $('#feedback').style.color=active?(message==='Perfect'?gold:message==='Miss'||message==='Wait'?'#ff9879':paper):'#fff2d6';
    $('#streak').textContent=hits+' / '+notes.length+' gates';
  }
}
function frame(){
  if(mode==='run'){
    const t=clock();advance(t);draw(t,true);
    if(t>=48-delay())end();
  }else if(mode==='menu'||mode==='loading')draw(reduced.matches ? .82 : performance.now()/1450,false);
  requestAnimationFrame(frame);
}
select(0);reset();frame();
