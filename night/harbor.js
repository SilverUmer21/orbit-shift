// Sky Harbor uses the game's frame clock. Coordinates match the 390 × 760 illustration.
OrbitNight.createHarbor = () => {
  const map = ui.campaign;
  const route = map.querySelector('.island-path');
  const islands = [...route.querySelectorAll('.island')];
  const names = ['Bloom','Ember','Void'];
  const goals = islands.map(el => el.querySelector('b').textContent);
  const hints = ['Tap the house to send a letter','Tap the fire to stoke the forge','Tap the eye to wake it'];
  const layers = [['grove','sakura','indigo','post'],['forge'],['temple']];
  const sprites = {};
  let selected = 0, direction = 1, changed = -10, fired = -10, lastPaint = -10;
  let progress, dirty = true, still = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seconds = () => performance.now()/1000;

  map.classList.add('harbor');
  route.className = 'harbor-view';
  route.innerHTML = `
    <button type="button" class="harbor-scene"><canvas aria-hidden="true"></canvas></button>
    <div class="harbor-nav">
      <button type="button" aria-label="Previous island">‹</button>
      <div class="harbor-heading" aria-live="polite" aria-atomic="true"><h3></h3><div></div></div>
      <button type="button" aria-label="Next island">›</button>
    </div>
    <div class="harbor-hint"></div>
    <div class="harbor-actions"></div>`;
  const scene = route.querySelector('.harbor-scene');
  const canvas = scene.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const heading = route.querySelector('h3');
  const caption = heading.nextElementSibling;
  const hint = route.querySelector('.harbor-hint');
  const actions = route.querySelector('.harbor-actions');
  const [previous,next] = route.querySelectorAll('.harbor-nav button');
  // Keep the actual chapter buttons and their game listeners, including unlock checks.
  islands.forEach((el,i) => {
    el.className = 'harbor-action '+names[i].toLowerCase()+'-island';
    actions.append(el);
  });
  function prepare(i) {
    for (const name of layers[i]) {
      if (sprites[name]) continue;
      const image = new Image();
      image.decoding = 'async';
      sprites[name] = image;
      image.src = 'night/harbor/'+name+'.png';
      image.decode().then(() => {image.ready=true; dirty=true}).catch(() => {
        image.failed=true;
        dirty=true;
      });
    }
  }
  function select(index, step=0) {
    selected = (index+names.length)%names.length;
    direction = step;
    changed = seconds();
    fired = -10;
    dirty = true;
    prepare(selected);
    map.dataset.island = names[selected].toLowerCase();
    heading.textContent = names[selected];
    heading.dataset.restored = progress.stages[selected] || 0;
    scene.setAttribute('aria-label',hints[selected]);
    hint.textContent = hints[selected];
    caption.textContent = goals[selected];
    islands.forEach((el,i) => {
      el.hidden = selected!==i;
      if (el.hidden) return;
      const locked = i===2 || (i===1 && !progress.unlocked);
      if (i!==2) el.disabled = locked;
      if (locked) {
        el.innerHTML = lockIcon + (i===2 ? 'Coming soon' : 'Clear Crown of Petals');
        return;
      }
      const levels = campaignLevels.filter(level=>level.biome===map.dataset.island);
      const earned = levels.reduce((sum,level)=>sum+(progress.ratings[level.id]||0),0);
      caption.innerHTML += ' <span class="harbor-stars">★ '+earned+'/'+levels.length*3+'</span>';
      el.innerHTML = '<img src="night/harbor/manta.png" alt=""><span class="explore">Explore '+names[i]+'</span>';
    });
  }
  function move(step) {select(selected+step,step)}
  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  let start, ignoreUntil = 0;
  scene.onpointerdown = event => {
    if (!event.isPrimary) return;
    scene.setPointerCapture(event.pointerId);
    start = event.clientX;
  };
  scene.onpointercancel = () => {start=null};
  scene.onpointerup = event => {
    if (start==null || !event.isPrimary) return;
    const dx = event.clientX-start;
    start=null;
    if (Math.abs(dx)>34) {
      ignoreUntil = seconds()+.25;
      move(dx<0 ? 1 : -1);
    }
  };
  scene.onclick = () => {
    if (seconds()<ignoreUntil) return;
    fired=seconds();
    dirty=true;
    if (state.reducedEffects || reduced.matches) setTimeout(()=>{dirty=true},610);
  };

  const centerY = 290;
  let scale = 1;
  // Resize only on a layout change, never during a draw.
  function resizeScene(w,h) {
    if (!w || !h) return;
    const density = Math.min(window.devicePixelRatio||1,1.75,720/w);
    canvas.width = Math.round(w*density);
    canvas.height = Math.round(h*density);
    scale = Math.min(canvas.width/390,canvas.height/428);
    ctx.setTransform(scale,0,0,scale,canvas.width/2-195*scale,canvas.height/2-centerY*scale);
    dirty = true;
  }
  new ResizeObserver(([entry]) => resizeScene(entry.contentRect.width,entry.contentRect.height)).observe(scene);

  function paint(t) {
    const calm = state.reducedEffects || reduced.matches;
    if (still!==calm) {dirty=true;still=calm}
    const age = Math.max(0,t-fired);
    if (!dirty && (calm || t-lastPaint<1/61)) return;
    lastPaint=t;
    dirty=false;
    ctx.clearRect(195-canvas.width/(2*scale)-1,centerY-canvas.height/(2*scale)-1,canvas.width/scale+2,canvas.height/scale+2);
    const clock = calm ? 1 : t;
    backdrop(selected,clock);
    if (layers[selected].some(name=>sprites[name].failed)) {
      if (hint.textContent!=='Artwork unavailable') hint.textContent='Artwork unavailable';
      return;
    }
    if (!layers[selected].every(name=>sprites[name].ready)) return;
    const slide = calm ? 0 : direction*315*pow(clamp(1-(t-changed)/.4),3);
    local(slide,4*sin(clock*1.3),0,1,()=>{
      [bloom,ember,eclipse][selected](clock,calm ? 10 : age);
    });
    // A cleared level adds a permanent light to the island.
    for(let n=0;n<(progress.stages[selected]||0);n++){
      const x=[62,320,32,356][n]+slide, y=[182,144,262,231][n];
      glow(x,y,13,'#ffb83a',.52);
      shine(x,y,5+sin(clock*2+n),'#fff2a7');
    }
    if (calm && age<.6) {
      shine([214,195,195][selected],[262,286,252][selected],15,'#fff9c7');
    }
  }
  const {sin,cos,PI,abs,pow,min,max,exp}=Math, tau=2*PI;
  const frac=t=>t-Math.floor(t), noise=i=>frac(sin(198.4*i+42)*3171),clamp=x=>min(1,max(0,x));
  function local(x,y,rot,s,draw){
   ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);draw();ctx.restore();
  }
  const paths = new Map();
  function shape(d,c){
   if(!paths.has(d))paths.set(d,new Path2D('M'+d));
   ctx.fillStyle=c;ctx.fill(paths.get(d));
  }
  function dot(x,y,r,c,h=r){
   ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,r,h,0,0,tau);ctx.fill();
  }
  function glow(x,y,r,c,a=1){
   const gr=ctx.createRadialGradient(x,y,0,x,y,r);
   gr.addColorStop(0,c+'ff');gr.addColorStop(.37,c+'77');gr.addColorStop(1,c+'00');
   ctx.save();ctx.globalAlpha*=clamp(a);ctx.globalCompositeOperation='lighter';ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()
  }
  function shine(x,y,r,c){local(x,y,0,r,()=>shape('0 -1 .2 -.2 1 0 .2 .2 0 1 -.2 .2 -1 0 -.2 -.2',c))}
  const sprite=name=>ctx.drawImage(sprites[name],0,60,390,460);
  function backdrop(i,t){
   const x=[233,186,195][i],y=[193,236,224][i];

   dot(x,y,i===1?139:112,['#fff4c4','#ffbb54','#ffdf95'][i]);
   if(i===2)dot(x+14,y-5,106,'#392e69');
   for(let j=0;j<42;j++){
    const x=noise(j)*390,y=92+noise(j+51)*390;
    ctx.globalAlpha=.5+.36*sin(1.7*t+63*j);
    if(j%6)dot(x,y,noise(j+3)*1+.45,'#fffed5');else shine(x,y,3+2*sin(t+j),'#fff8cc');
   }
   ctx.globalAlpha=1;
   for(let j=0;j<8;j++){
    local((j%2?358:18)+sin(.25*t+j)*24,187+j*34,0,.6+noise(j),()=>{
     shape('-104 0 Q-98-9-69-9Q-68-33-35-26Q-14-61 16-28Q42-31 55-14Q77-16 88 0',j<4?'#fff1d624':i===1?'#46162e65':'#10283b55')
    });
   }
   for(let j=0;j<2;j++)local(0,340+j*41,0,1,()=>{
    shape('0-34L39-68 91-8 193-42 296-24 362-70 390-50V10L335 60 192 70 0 13',i===1?'#491a3444':'#0b304844')
   });
  }
  function smoke(x,y,s,t,c){
   for(let j=11;j>=0;j--){
    const a=frac(j/12+t*.32),w=15*a*a+sin(t*2-6*a)*a*9;
    ctx.globalAlpha=(1-a)*.63*clamp((y-a*72*s-73)/20);dot(x+w*s,y-a*72*s,(4+11*a)*s,c,(5+6*a)*s);
   }
   ctx.globalAlpha=1;
  }
  function lantern(x,y,s,t){
   local(x,y,.11*sin(2*t+.1*x),s,()=>{
    shape('-1 0H1V13H-1','#512634');
    shape('0 8 10 15 7 31 0 36-7 31-10 15','#541f2b');
    shape('-7 16H7L5 29H-5','#ffb32d');
    shape('-3 16H3V29H-3','#fff7a2');
    shape('-10 15 0 9 10 15','#b45330');
    glow(0,22,32,'#ff871c',.6+.09*sin(t*4))
   });
  }
  function petal(x,y,s,t){
   local(x,y,t*1.7,s,()=>{
    ctx.scale(.6+.45*sin(4*t),1);shape('0 6Q-8 0-3-6L0-4 3-6Q7 1 0 6','#ffa9a0')
   })
  }
  // Use the same pivot for every house effect and the contact shadows.
  function cottageSpace(draw){
   ctx.save();ctx.translate(218,346);ctx.scale(.90,.90);ctx.translate(-218,-346);draw();ctx.restore()
  }
  function bloom(t,u){
   cottageSpace(()=>smoke(292,162,.88,t,'#ffe8ce'));
   sprite('grove');
   const gust=u<2?sin(u*6)*exp(-2*u):0;
   local(110,261,.018*sin(t*1.5)+.064*gust,1,()=>ctx.drawImage(sprites.sakura,-110,-201,390,460));
   shape('184 331 218 328 239 345 207 350 183 339Z','#ffdb90');
   cottageSpace(()=>{
   dot(228,325,79,'#09554b64',20);dot(239,326,63,'#033b384f',15);
   shape('183 340 199 329 250 340 243 351 188 348Z','#2b3e394d');
   ctx.drawImage(sprites.indigo,129,132,224,224);
  
   const light=.7+.12*sin(t*2)+.07*sin(t*4);
   glow(296,284,36,'#ff9429',light);glow(220,288,23,'#ffa12d',light*.74);
   if(u<.68){const flash=sin(PI*u/.68);glow(214,252,28,'#ffbb44',flash);shine(214,252,13*flash,'#fff9c7')}
   lantern(261,274,.79,t);
   });
   sprite('post');
   for(let j=0;j<13;j++){
    let a=frac(t*(.95+noise(j)*.55)+noise(j+4)),x=81+noise(j+66)*36;
    ctx.globalAlpha=sin(a*PI)*.84;
    dot(x+(102-x)*a*.23,366+(x-76)*.26+a*87,.6+noise(j+1)*.78,'#d4ffff',4+noise(j)*12)
   }
   ctx.globalAlpha=1;
   for(let j=0;j<12;j++){
    let a=frac(t*.8+j*.09);ctx.globalAlpha=(1-a)*.75;
    dot(102+sin(j*37)*a*46,463-16*sin(PI*a)+a*18,3+10*a,'#cfffff');
   }
   ctx.globalAlpha=1;
   for(let j=0;j<7;j++)dot(61+j*14,466+3*sin(j+t*2),12+noise(j)*10,'#8fdadc',7+noise(j)*9);
   for(let j=0;j<12;j++){
    const a=frac(t*(.12+.12*noise(j))+noise(j+55));
    ctx.globalAlpha=clamp(sin(a*PI)*3);
    petal(15+noise(j+14)*147+12*sin(11*a+j)+a*24,143+noise(j+12)*78+204*a,.5+.45*noise(j),t+j);
   }
   ctx.globalAlpha=1;
   if(u<2.5){
    const q=u/2.5;
    for(let j=0;j<14;j++)petal(98+sin(j*43)*78+q*215,182+cos(j*3)*47-50*sin(4*q+j)+195*q*q,.89,u+j);
    const x=158+281*q*q-83*sin(q*tau),y=305-210*sin(q*2.37);
    local(x,y,-.28+.41*sin(8*q),min(1.4,12*q),()=>{
     glow(0,0,26,'#ffb732',.64);shape('-14-10H14V10H-14','#fff2bd');
     shape('-14-9 0 1 14-9 14-6 0 5-14-6','#dd8d42');dot(0,2,3.4,'#e74634')
    })
   }
  }
  function tongue(x,y,w,h,t,c,sway=1){
   const a=sin(6*t)*.13,b=cos(9*t)*.24,d=sin(5*t+.8)*.38*sway;
   local(x,y,0,1,()=>{
    ctx.scale(w,h*(1+.064*sin(t*9)+.05*cos(t*5.2)));
    ctx.beginPath();ctx.moveTo(0,0);
    ctx.bezierCurveTo(-.82,.02,-1.19,-.22,-.86+a,-.58+b*.36);
    ctx.quadraticCurveTo(-.81,-.4,-.52+b,-.38);
    ctx.bezierCurveTo(-.91+a,-.77,.04+b,-.65,d,-1);
    ctx.bezierCurveTo(.18+d,-.76,.78+a,-.71,.49+b,-.36);
    ctx.quadraticCurveTo(.82,-.4,.82-a,-.61+b*.3);
    ctx.bezierCurveTo(1.08,-.37,1.02,.02,0,0);
    ctx.fillStyle=c;ctx.fill()
   })
  }
  function ember(t,u){
   const pulse=.09*sin(t*9)+.09*sin(t*5.1)+.04*sin(t*17),burst=u<2?min(u*6,1)*exp(-u*1.86):0;
   smoke(104,117,1.35,t*.85,'#74253a');smoke(299,156,1,t+.3,'#812c40');
   sprite('forge');
   shape("73 273H75V288H73ZM312 269H314V279H312Z","#391728");
   lantern(74,284,.84,t);lantern(313,275,.84,t);
   glow(195,300,138,'#fd420b',.57+pulse+burst);
   glow(194,367,102,'#ff4a04',.4+pulse);
   for(let j=0;j<6;j++){
    const a=frac(t*.72+j/6);
    const x=a<.33?193+a*48:a<.5?209-(a-.33)*87:194;
    ctx.globalAlpha=sin(PI*a);dot(x,332+103*a,11*(1-a)+2,'#fff598',1.9)
   }
   ctx.globalAlpha=1;
   for(let k=0;k<9;k++){
    let a=frac(k/9+t*.82),x=195+sin(83*k)*(32-18*a)+sin(a*10+k)*8;
    ctx.globalAlpha=1-a;dot(x,312-a*98,6*(1-a)+1,'#ff5d12',14*(1-a));
   }
   ctx.globalAlpha=1;
   tongue(195,333,51,97+105*burst,t,'#ff3e13');
   tongue(193,333,45,84+82*burst,t+.41,'#ff8210');
   tongue(194,333,36,67+68*burst,t+.14,'#ffcb19');
   tongue(196,333,26,49+40*burst,t+.61,'#fff88f');
   glow(195,318,60,'#ff861e',.57+pulse);
   for(let j=0;j<52;j++){
    const a=frac(noise(j+49)+t*(.29+.39*noise(j))),b=j%3===1;
    const x=b?(j%2?104:299)+sin(j*28)*19+a*20:195+sin(j*76)*(34+104*a)+12*sin(9*a+j);
    const y=b?(j%2?118:156)-a*82:335-215*a;
    ctx.globalAlpha=sin(a*PI)*clamp((y-74)/20);dot(x,y,.4+noise(j+1)*1.4,'#ffdc60',noise(j)*3+1);
   }
   ctx.globalAlpha=1;
   if(u<1.9){
    for(let j=0;j<40;j++){
     const a=u/(1.23+noise(j)*.65);
     if(a>=1)continue;
     const x=195+sin(9*j)*185*a,y=315-(164+noise(j+64)*194)*a+164*a*a;
     glow(x,y,11,'#ff8614',1-a);shine(x,y,4*(1-a),'#fff6a1')
    }
   }
  }
  function eclipse(t,u){
   sprite('temple');
   const pulse=exp(-u*1.4)*sin(4*u);
   for(let j=0;j<5;j++)local(195,250,.168*t*(j%2?1:-1)+j,1,()=>{
    ctx.beginPath();ctx.arc(0,0,29+j*5,0,5.1);ctx.strokeStyle='#afa0fb75';ctx.lineWidth=1;ctx.stroke();
    shine(29+j*5,0,3,'#ffefaf')
   });
   glow(195,250,88,'#b275ff',.58+pulse);
   local(195,250+3*sin(t*2),0,1+pulse*.23,()=>{
    ctx.scale(1,1-.96*pow(max(0,cos(1.05*t)),110));shape('-43 0 Q0-40 43 0 Q0 40-43 0','#f5daff');
    dot(5*sin(t),0,17,'#35245b');shine(5*sin(t),0,10,'#ffde74')
   });
   for(let j=0;j<3;j++)glow(195,335+27*frac(t*.48+j/3),33,'#b784ff',.31);
   for(let j=0;j<8;j++){
    const a=t*.39+j*tau/8;
    if(sin(a)<0&&abs(cos(a))<.75)continue;
    local(195+171*cos(a),293+109*sin(a),sin(a+t)*.39,1+.31*sin(a),()=>{
     shape('0-17 8 0 0 18-8 0','#bb9aff');shape('0-17V18L8 0','#7354ae');shape('0-17 8 0 0-4-8 0','#ffe399')
    })
   }
   if(u<2)glow(195,250,60+u*118,'#d2b2ff',.68*(1-u*.5))
  }
  return {
    open(data) {
      progress=data;
      select(selected);
      resizeScene(scene.clientWidth,scene.clientHeight);
      paint(seconds());
    },
    paint, move,
    explore() {islands[selected].click()},
  };
};
