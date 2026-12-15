// The Night Post art. All coordinates in the courier rig are in its 160 × 172 viewBox.
OrbitNight.dress = part => {
  for (const [suffix, flip] of [['L',''],['R','translate(160 0) scale(-1 1)']]) {
    part('fw'+suffix).innerHTML = `<g transform="${flip}">
      <path fill="#063437" d="M75 84 30 96 9 82 2 42 12 33 48 45Z"/>
      <path fill="#bcf7d5" d="M75 80 29 91 10 78 3 40 13 33 46 45Z"/>
      <path fill="#68d6ac" d="M3 40 37 66 75 80 29 91 10 78Z"/>
      <path fill="#30a28b" d="M10 78 37 66 29 91Z"/>
      <path fill="#fef5d7" d="M3 40 13 33 46 45 16 39Z"/>
      <path fill="#197369" d="M15 46 37 54 31 73 14 64Z"/>
      <path fill="#ffd468" d="M15 46 37 54 23 60Z"/>
      <path fill="#ff795e" d="M18 54 29 58 25 67 16 62Z"/>
      <path fill="#fff4dc" d="m39 58 5 4 -3 5 -5 -4Z"/>
    </g>`;
  }
  const bag=part('satchel');
  for(const side of ['left','right']){
    const arm=document.createElementNS(bag.namespaceURI,'g');
    if(side==='right') arm.setAttribute('transform','translate(166 0) scale(-1 1)');
    arm.innerHTML=`<path d="M68 85 Q53 91 60 104L69 108 73 97Z" fill="#20565c"/>
      <path d="M68 85 Q57 86 56 99L64 97Z" fill="#3e9486"/>
      <g class="mitten ${side}">
        <path d="M59 99Q58 94 64 93L69 93Q72 86 76 90L75 95Q81 100 75 105L67 108Q60 108 59 99" fill="#fff3d5" stroke="#59382e" stroke-width="1.5"/>
        <path d="M61 101 68 103 77 100 74 105 66 107Z" fill="#e8c694"/>
        <path d="M55 98 60 94 66 106 60 109Z" fill="#ff755a"/>
      </g>`;
    bag.append(arm);
  }
  const head = part('head');
  const cap = document.createElementNS(head.namespaceURI,'g');
  while (part('grin').nextElementSibling) part('grin').nextElementSibling.remove();
  cap.innerHTML = `<path fill="#092e39" stroke="#76cbb0" stroke-width=".9" d="M60 46 55 35 64 28 89 24 103 30 100 45Z"/>
    <path fill="#216263" d="M56 35 64 28 89 24 102 30 84 30Z"/>
    <path fill="#123f46" d="M56 35 84 30 80 44 60 46Z"/>
    <path fill="#ffcb55" d="M59 42 100 39 100 44 60 47Z"/>
    <path fill="#15857a" d="M59 46 100 43 105 47 82 51 59 49Z"/>
    <path fill="#59c59d" d="M59 46 100 43 105 47 75 47Z"/>
    <path fill="#fff5d9" d="m73 33 13 -1 1 8 -13 1Z"/>
    <path fill="#e7bb74" d="m73 33 7 6 6 -7 -6 4Z"/>`;
  cap.classList.add('postal-cap');
  head.append(cap);
  // Scale around the neck, preserving the animated pivot.
  const collar = document.createElementNS(head.namespaceURI,'g');
  collar.setAttribute('transform','translate(80 74) scale(1.46) translate(-80 -74)');
  head.before(collar);
  collar.append(head);
  for(const side of ['L','R']) {
    const eye = part('eye'+side).querySelector('ellipse');
    eye.setAttribute('rx',4.1);
    eye.setAttribute('ry',5.4);
    eye.setAttribute('fill','#112f36');
  }
};

OrbitNight.drawGate = (gate,time,palette) => {
  const half = gate.opening/2;
  const start = gate.gap+half, end = gate.gap+TAU-half;
  const r = gate.radius;
  const ink = '#081d26', paper = gate.heat ? '#ff9172' : gate.pair ? '#a7d8f2' : '#a5ebd1';
  function arc(radius,from,to,color,weight) {
    ctx.beginPath(); ctx.arc(cx,cy,radius,from,to);
    ctx.strokeStyle=color; ctx.lineWidth=weight; ctx.stroke();
  }
  ctx.save();
  ctx.lineCap='butt';
  const distance = r-orbitRadius;
  ctx.globalAlpha=gate.resolved ? Math.max(0, .28+distance/60) : Math.min(1,1.4-distance/(width*.56));
  const weight=gate.guardian?12:8;
  arc(r-2,start,end,ink,weight+5);
  arc(r,start,end,paper,weight);
  arc(r-2,start,end,gate.heat?'#d95a42':'#398e89',3);
  if (!gate.resolved) {
    const travel=gateTravelTime(gate,Math.max(0,distance));
    const target=gate.gap + gate.rotation*travel;
    const limit=half-.105;
    const obscured=[-1,1].some(side=>{
      const a=gate.gap+side*half;
      return Math.abs(r*Math.cos(a))>cx-10 || cy+r*Math.sin(a)<90 || cy+r*Math.sin(a)>height-10;
    });
    const nearest = !gates.some(other=>!other.resolved && other.radius<r);
    for (const side of [-1,1]) {
      const a=gate.gap+side*half;
      ctx.save();
      ctx.translate(cx+r*Math.cos(a),cy+r*Math.sin(a));ctx.rotate(a);ctx.scale(1,side);
      ctx.fillStyle='#fff4dc';
      ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.lineTo(4,16);ctx.lineTo(-4,16);ctx.fill();
      ctx.fillStyle=paper;ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(9,0);ctx.lineTo(-4,16);ctx.fill();
      ctx.restore();
      const edge=gate.gap+side*limit, inner=edge-side*perfectWindow(gate);
      arc(r,Math.min(edge,inner),Math.max(edge,inner),'#ffce57',gate.generous?4:2);
      if(nearest && distance>14 && (obscured || Math.abs(gate.rotation*travel)>.065)) {
        const mark=target+side*limit;
        ctx.save();
        ctx.translate(cx+orbitRadius*Math.cos(mark),cy+orbitRadius*Math.sin(mark));
        ctx.rotate(mark);ctx.scale(1,side);
        ctx.beginPath();ctx.moveTo(-6,-7);ctx.lineTo(0,0);ctx.lineTo(6,-7);
        ctx.strokeStyle='#fff4dc';ctx.lineWidth=2.5;ctx.stroke();ctx.restore();
      }
    }
    if(gate.heat) drawHeatWarning(gate,palette);
    if(gate.letter && !gate.letterTaken) drawLetter(gate.gap+gate.letter*(half-.175),r,palette,time);
  }
  ctx.restore();
};

OrbitNight.home = (time,palette) => {
  const x=width*.64, y=height*.46, radius=Math.min(width*.204,height*.106);
  const r=radius*1.54;
  ctx.save();
  const sky=ctx.createRadialGradient(x,y,0,x,y,height*.58);
  sky.addColorStop(0,'#265957');sky.addColorStop(.58,'#10383e');sky.addColorStop(1,'#081f28');
  ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
  for (const [u,v,s] of [[.12,.31,4],[.24,.39,2],[.86,.24,3],[.94,.63,2],[.73,.71,4],[.1,.45,1],[.16,.23,1],[.52,.74,1]]) {
    ctx.save();ctx.translate(width*u,height*v);
    ctx.fillStyle=s>3?'#ffcd66':'#b8e1c8';
    ctx.beginPath();ctx.moveTo(0,-1.6*s);ctx.lineTo(s,0);ctx.lineTo(0,1.6*s);ctx.lineTo(-s,0);ctx.fill();ctx.restore();
  }
  ctx.save();ctx.setLineDash([2,6]);ctx.strokeStyle='#d2f3d099';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();ctx.restore();
  OrbitArt.drawLivingPlanet(ctx,'bloom-crown',{x,y,radius,paletteId:palette.id,time,reduced:state.reducedEffects});
  const a=state.reducedEffects?-.8:player.angle;
  const px=x+r*Math.cos(a), py=y+r*Math.sin(a);
  ctx.save();ctx.translate(px,py);ctx.rotate(a+Math.PI/2);
  drawGlider(ctx,currentRider(),palette,.89,time,0,false,0);ctx.restore();
  ctx.restore();
  return {x:px,y:py};
};

OrbitNight.setup = () => {
  OrbitNight.post();
  ui.mailTabs.after(ui.lanterns);
  ui.lanterns.removeAttribute('aria-hidden');
  ui.lanterns.setAttribute('role','button');
  ui.lanterns.tabIndex=0;
  ui.lanterns.onkeydown=e=>{
    if(['Enter','Space'].includes(e.code)){e.preventDefault();e.stopPropagation();openLanternSheet();}
  };
  const progress=document.createElement('div');
  progress.id='journeyLine';
  progress.innerHTML='<b></b><i></i>';
  ui.campaignRun.before(progress);
  const courier=document.createElement('div');
  courier.className='delivery';
  ui.results.querySelector('.result-head').after(courier);
  const rig=OrbitPip.create(courier);
  let shown=false;
  OrbitNight.tick=dt=>{
    const visible=!ui.results.hidden && ui.rewardSeal.hidden && state.runType==='campaign' && !state.practice;
    if (courier.hidden === visible) courier.hidden = !visible;
    if (visible) {
      if(!shown) {
        rig.setReduced(state.reducedEffects);
        rig.setReady(state.levelComplete);
        rig.react(state.levelComplete?'present':'peek');
        if (state.levelComplete && !state.reducedEffects && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const letter=courier.querySelector('[id$="_letter"]');
          letter.animate([
            {translate:'115px -40px', rotate:'-28deg',opacity:0},
            {translate:'55px -65px', rotate:'-12deg',opacity:1,offset:.42},
            {translate:'0px 0px',rotate:'0deg',opacity:1}
          ],{duration:640,easing:'ease-out'});
        }
        courier.dataset.pose=state.reducedEffects?'still':state.levelComplete?'salute':'adjust';
      }
      rig.tick(dt);
    }
    shown=visible;
  };
  OrbitNight.hud=()=>{
    const active=state.runType==='campaign' && state.mode==='run';
    ui.shell.classList.toggle('delivery-run',active);
    if (!active) return;
    const level=currentCampaignLevel();
    const name=width<365 ? "Level "+(campaignLevels.indexOf(level)+1) : level.name;
    if (progress.firstChild.textContent!==name) progress.firstChild.textContent=name;
    progress.lastChild.style.transform='scaleX('+Math.min(1,state.elapsed/level.duration)+')';
  };
};

// Carry the real equipped plane from Pip's satchel into the first orbit.
let handoff;
OrbitNight.launch = source => {
  const box=source.getBoundingClientRect(), screen=canvas.getBoundingClientRect();
  if (state.reducedEffects || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  handoff={x:box.left-screen.left+box.width*.52,y:box.top-screen.top+box.height*.56,start:performance.now()};
};
OrbitNight.launching = (point,time,palette) => {
  if (!handoff) return false;
  const t=Math.max(0,(performance.now()-handoff.start)/420);
  if(t>=1 || !guide) { handoff=null; return false; }
  const ease=t*t*(3-2*t);
  ctx.save();
  ctx.translate(handoff.x+(point.x-handoff.x)*ease-38*Math.sin(Math.PI*t),handoff.y+(point.y-handoff.y)*ease);
  ctx.rotate(player.angle+Math.PI/2-(1-ease)*1.8);
  ctx.scale(1,.18+.82*ease);
  drawGlider(ctx,currentRider(),palette,1,time,0,false,0);
  ctx.restore();
  return true;
};
