// Preserve the small postal outpost on Home. The map has room for chapter artwork.
const crest = (art, box='0 0 48 48') => `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`;
function islandIcon() {
  const facet=(fill,d,cls='')=>`<path class="${cls}" fill="#${fill}" d="${d}"/>`;
  const group=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const rock=(x,y,s,a,b)=>group(x,y,s,facet(a,'M-9 0 1-5 10 0 3 15-5 9Z')+facet(b,'M-9 0 1 3 3 15-5 9Z'));
  const sparkle=(x,y,s)=>group(x,y,s,facet('fff4bb','M0-8 2-2 7 0 2 2 0 8-2 2-7 0-2-2Z','twinkle'));
  const tree=(x,y,s)=>group(x,y,s,
    facet('4c3744','M-3 0-4-20-15-30-3-25 1-43 4-20 14-31 3-11 3 0Z')+
    facet('cf4160','M-25-33-17-51 5-56 24-43 18-27 1-21-10-27-19-24Z')+
    facet('ff8491','M-27-37-14-53-7-52 2-65 20-59 26-43 16-32 3-35-9-28Z')+
    facet('ffd5b2','M-27-37-14-53-7-52 2-65 20-59 3-51 0-43-12-45Z'));
  const bloom=[
    rock(24,137,.66,'2d7979','61b893'),rock(156,127,.84,'196164','429581'),
    facet('164453','M10 94 163 86 150 122 133 125 124 145 109 142 96 165 76 151 56 148 44 123 25 121Z'),
    facet('227575','M10 94 86 112 76 151 56 148 44 123 25 121ZM103 118 133 108 124 145 109 142Z'),
    facet('409981','M22 100 48 109 44 123 25 121ZM50 112 76 124 76 151Z'),
    facet('4eb67a','M7 88 35 69 138 65 171 87 161 104 138 109 123 121 66 126 42 113 14 108Z'),
    facet('aceb88','M7 88 36 69 100 59 149 69 171 87 144 101 113 112 62 113 39 103Z'),
    facet('46c5c1','M85 86 113 92 102 104 112 112 77 116 73 105 93 97Z'),
    facet('64e3e3','M76 111 111 110 96 161 88 178 75 158Z'),
    facet('239ebc','M99 111 111 110 96 161 88 178Z'),
    facet('d6fff0','M76 111 83 112 79 151ZM88 118 94 117 89 146Z','cascade'),
    tree(50,88,1.14),tree(140,86,.82),
    facet('286657','M60 91 127 87 143 93 93 104Z'),
    facet('ffefd0','M77 56 121 53 125 90 99 98 74 92Z'),
    facet('ecab72','M98 63 121 53 125 90 99 98Z'),
    facet('773547','M65 60 96 41 133 57 99 73Z'),
    facet('ff6748','M63 58 95 25 134 55 99 68Z'),
    facet('bc3340','M95 25 134 55 99 68Z'),
    facet('fff7d4','M93 28V4H96V28Z M76 53 95 32 86 49Z'),
    facet('ff7557','M96 5H127L120 12 127 19H96Z','pennant'),
    facet('17545a','M81 94V82a6 6 0 0 1 12 0V96ZM105 76l12-4V82l-12 4Z'),
    tree(36,103,.54),tree(131,105,.41),
    sparkle(66,91,.62),sparkle(150,50,.67),sparkle(51,19,.66)
  ];
  return crest(bloom.join(''),'0 0 180 180');
}
const symbols={
  back:'<path fill="#fff4da" d="M4 24 24 5v11h18v16H24v11Z"/><path fill="#7bcbb0" d="M4 24h38v8H24v11Z"/>',
  gear:'<path fill="#a0ead0" d="m19 3 10 0 2 6 5 3 6-1 4 9-5 5v4l3 6-7 7-7-3-5 1-4 6-9-4 1-7-4-5-7-1V18l6-2 4-5-1-5Z"/><circle fill="#164552" cx="24" cy="24" r="11"/><circle fill="#ffce61" cx="24" cy="24" r="6"/>',
  sound:'<path fill="#ffcf69" d="M4 17h9L25 7v34L13 31H4Z"/><path d="M31 15q9 9 0 18m5-24q16 15 0 30" fill="none" stroke="#fff4dc" stroke-width="4"/>',
  haptics:'<rect x="13" y="6" width="22" height="36" rx="5" fill="#a4eccd"/><path stroke="#204e53" stroke-width="4" d="M20 36h8"/><path stroke="#ffcb59" stroke-width="4" fill="none" d="M8 14 4 20l4 7-4 7M40 14l4 6-4 7 4 7"/>',
  effects:'<path fill="#ffd061" d="M17 3 22 20 36 25 22 30 17 46 12 30 0 25 12 20Z"/><path fill="#fff2ce" d="m37 2 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>',
  fold:'<path fill="#fff2ce" d="M2 18 46 5 31 43 20 28Z"/><path fill="#ff7259" d="M46 5 20 28 15 40 14 24Z"/><path fill="#6bbfae" d="M15 40 20 28 26 34Z"/>',
  classic:'<path d="M11 18A16 16 0 1 1 9 29" stroke="#abefd2" fill="none" stroke-width="7"/><path fill="#ffc955" d="M3 6v18h19Z"/>',
  extras:'<rect fill="#fff2cf" x="3" y="10" width="42" height="29" rx="3"/><path fill="#dfb780" d="M3 12 24 31 45 12Z"/><circle fill="#fa715b" cx="24" cy="27" r="6"/>'
};
function wordmark(){
  const word=(label,x,y,color,edge)=>`<g transform="translate(${x} ${y})">
    ${[["#06202b",8,13],[edge,6,3],[color,0,1]].map(([fill,dy,stroke])=>`<text x="0" y="${dy}" fill="${fill}" stroke="${fill}" stroke-width="${stroke}" stroke-linejoin="round" textLength="232" lengthAdjust="spacingAndGlyphs">${label}</text>`).join('')}
    </g>`;
  return crest(`<g transform="rotate(-6 166 88)">
    ${word('ORBIT',28,74,'#fff5d9','#59b498')}
    <path d="M118 161C-19 172-25 102 224 81L267 77C34 116-17 153 118 161" fill="#9aeaca"/>
    ${word('SHIFT',74,147,'#ffcf56','#e36940')}
    <g class="letter-plane" transform="translate(263 33) rotate(9)">
      <path d="M0 21 68 0 44 53 27 34Z" fill="#fff5d9"/><path fill="#fa7057" d="M68 0 27 34 18 51 16 27Z"/><path fill="#bd5948" d="M18 51 27 34 35 42Z"/>
    </g>
    <path fill="#ffce5d" d="M10 60l3 8 7 3-7 3-3 8-3-8-7-3 7-3ZM279 16l3 9 9 4-9 3-3 9-3-9-8-3 8-4Z"/>
  </g>`,'-6 -7 338 190');
}
OrbitNight.post = () => {
  const one=selector=>document.querySelector(selector);
  one('#home h1').innerHTML=wordmark();
  one('#openSettings').innerHTML=crest(symbols.gear);
  one('#openIslands').innerHTML=islandIcon();
  one('#openGarage').insertAdjacentHTML('afterbegin',crest('<path fill="#ffeecc" d="M4 19 24 5 44 19V42H4Z"/><path fill="#194551" d="M10 23H38V42H10Z"/><path fill="#ff795b" d="M0 18 24 1 48 18 44 22 24 9 4 22Z"/>'));
  document.querySelectorAll('.back').forEach(b=>b.innerHTML=crest(symbols.back));
  document.querySelectorAll('#play .play-label svg,#chapterPlay .play-label svg').forEach(el=>el.outerHTML=crest(symbols.fold));
  one('#retry .play-label svg').outerHTML=crest(symbols.classic.replace('#abefd2','#462e29').replace('#ffc955','#462e29'));
  const labels=[
    ['Sound','Music and flight sounds'],['Haptics','Vibrate on turns and impacts'],['Reduced effects','Less motion and fewer sparks'],
    ['Express fold','Hold to fly faster'],['Turn on touch','Reverse on press instead of release'],['Night Post','Parcels, postcards and album']
  ];
  document.querySelectorAll('.setting-list label').forEach((row,i)=>{
    const key=row.querySelector('input').id.replace('Toggle','');
    row.insertAdjacentHTML('afterbegin',crest(symbols[key]));
    row.querySelector('b').textContent=labels[i][0];
    row.querySelector('small').textContent=labels[i][1];
  });
  one('#settings .eyebrow').textContent='Flight desk';
  one('#campaign .eyebrow').textContent='Night Post';
  one('#ascension svg').outerHTML=crest(`
    <path d="M40 27C26 8 5 8 5 27S26 46 40 27 75 8 75 27 54 46 40 27" stroke="#113342" stroke-width="10" fill="none"/>
    <path d="M40 27C26 8 5 8 5 27S26 46 40 27 75 8 75 27 54 46 40 27" stroke="#82e7ca" stroke-width="5" fill="none"/>
    <path d="M23 13Q32 16 40 27T60 41" stroke="#164351" stroke-width="10" fill="none"/>
    <path d="M23 13Q32 16 40 27T60 41" stroke="#ffe38f" stroke-width="5" fill="none"/>
    <g class="ascend-plane"><path fill="#fff9d5" d="M39 9 72 2 59 25 52 16Z"/><path fill="#ff7252" d="M72 2 52 16 49 23 48 14Z"/></g>
  `,'0 0 80 52');
  one('#ascension').insertAdjacentHTML('beforeend',crest('<path d="M12 5 41 24 12 43 18 24Z" fill="#ffda78"/>'));
  OrbitNight.harbor = OrbitNight.createHarbor();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotion(){
    document.documentElement.classList.toggle('calm',reduced.matches||ui.effects.checked);
  }
  reduced.addEventListener('change',syncMotion);
  ui.effects.addEventListener('change',syncMotion);
  ui.effects.checked=state.reducedEffects;
  syncMotion();
};
