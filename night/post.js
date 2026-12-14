// Preserve the small postal outpost on Home. The map has room for chapter artwork.
const crest = (art, box='0 0 48 48') => `<svg viewBox="${box}" aria-hidden="true">${art}</svg>`;
function landmark(kind,icon=false) {
  const facet=(fill,d,cls='')=>`<path class="${cls}" fill="#${fill}" d="${d}"/>`;
  const group=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const rock=(x,y,s,a,b)=>group(x,y,s,facet(a,'M-9 0 1-5 10 0 3 15-5 9Z')+facet(b,'M-9 0 1 3 3 15-5 9Z'));
  const sparkle=(x,y,s)=>group(x,y,s,facet('fff4bb','M0-8 2-2 7 0 2 2 0 8-2 2-7 0-2-2Z','twinkle'));
  if(icon){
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
  const shard=(x,y,s)=>group(x,y,s,facet('6758b7','M0-40 12-8 7 12-9 10-12-8Z')+
    facet('bea0ff','M0-40 1-4-9 10-12-8Z')+facet('433475','M1-4 12-8 7 12-9 10Z'));
  // Each chapter has a different horizon and a single focal point.
  const flower=(x,y,s)=>group(x,y,s,
    [0,72,144,216,288].map(a=>`<path fill="#fff5cb" transform="rotate(${a})" d="M0 0Q-6-5 0-8Q6-5 0 0"/>`).join('')+
    '<circle r="2.6" fill="#ffae31"/>');
  const leaf=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">`+
    facet('359e73','M0 0Q-21-14 1-37Q20-13 0 0')+facet('9aef99','M0 0Q-21-14 1-37Z')+'</g>';
  const garden=[
    // Terraces, stream and long folded ribbons of water.
    facet('0e414b','M14 97 43 130 62 135 81 155 100 157 112 145 133 139 161 100Z'),
    facet('146466','M22 100 65 113 81 155 54 130 43 130ZM92 121 145 109 121 132 110 133 100 157Z'),
    facet('32857a','M14 97 77 113 80 133 56 125 40 125ZM102 115 161 100 133 125 113 129Z'),
    facet('55bd82','M7 90Q24 72 48 76L83 64 158 76 173 92 160 106 140 108 121 118 79 122 53 113 25 111Z'),
    facet('b4ed88','M7 90 34 74 84 63 150 71 173 92 141 101 123 110 81 114 43 103 24 104Z'),
    facet('399974','M36 90 84 72 145 85 127 97 87 105Z'),
    facet('4ccdc2','M93 90 108 95 75 100 62 109 38 104 58 95Z'),
    facet('39aebb','M38 104 62 109Q67 132 60 154L55 149 50 167 42 156Z'),
    facet('7ce8de','M38 104 55 107Q60 131 50 167L42 156Z'),
    facet('e3fff0','M40 106 46 107 45 140ZM52 115 54 115 51 152Z','cascade'),
    // The petals grow out of a rosette of leaves.
    leaf(85,91,-68,1.56),leaf(101,90,64,1.64),leaf(78,92,-99,.87),leaf(110,91,104,.85),
    '<g class="lotus">',
    facet('de4867','M93 89 53 61 61 21 83 39 97 8 114 39 140 25 134 65Z'),
    facet('ffa0a4','M97 8 96 71 79 40Z M61 21 79 38 74 61Z M140 25 113 42 113 65Z'),
    facet('ffdaaf','M97 8 116 42 96 64Z'),
    facet('ff7e80','M92 86 55 72 34 37 70 44 96 70 118 46 155 40 137 73 99 88Z'),
    facet('ffd4bb','M34 37 70 44 96 70Z M155 40 118 46 96 70Z'),
    facet('b43859','M65 63 94 47 126 62 96 82Z'),
    facet('ffbb36','M70 42 86 50 96 31 106 50 122 42 111 68 81 68Z'),
    facet('ffed87','M70 42 86 50 96 31 97 64 83 62ZM106 50 122 42 108 62Z'),
    sparkle(96,30,.87),
    facet('ee546e','M32 61 66 58 95 80 124 58 157 61 130 83 97 94 61 84Z'),
    facet('ffb19d','M32 61 66 58 95 80ZM157 61 124 58 95 80Z'),
    facet('ff8790','M68 71 96 58 121 72 97 94Z'),
    facet('ffe0bc','M68 71 96 58 97 94Z'),
    '</g>',
    leaf(130,107,155,.68),leaf(141,104,190,.92),leaf(155,101,154,.48),
    '<path stroke="#62bd80" stroke-width="2" fill="none" d="M128 111Q142 127 126 141T122 162"/>',
    leaf(133,127,131,.43),leaf(128,138,222,.45),leaf(120,153,146,.38),
    flower(128,141,.68),
    flower(30,94,.88),flower(72,105,.6),flower(141,99,.86),flower(154,90,.5),
    sparkle(40,26,.76),sparkle(157,29,.61),
    sparkle(27,135,.62)
  ];
  const forge=[
    // The furnace hangs between two banks of basalt.
    '<circle cx="91" cy="74" r="52" fill="#bd3c39"/><circle cx="91" cy="71" r="46" fill="#ff8041"/>',
    facet('ffb444','M46 61A46 46 0 0 1 135 57Z'),
    facet('ffe395','M57 42A46 46 0 0 1 125 40Z'),
    facet('45253e','M8 101 21 61 36 56 47 80 66 33 91 54 119 46 136 83 150 49 162 55 173 105 151 126 124 133 110 152 88 159 69 148 58 134 36 131Z'),
    facet('86364a','M8 101 21 61 36 56 30 101ZM41 94 66 33 71 76ZM143 100 150 49 162 55 173 105Z'),
    facet('df5140','M21 61 36 56 31 82ZM66 33 91 54 70 62ZM150 49 162 55 158 78Z'),
    facet('ff7734','M8 101 64 82 116 84 173 105 151 114 134 113 108 126 87 124 63 117 45 122Z'),
    facet('ffce55','M27 103 61 87 119 88 160 105 113 108 92 118Z'),
    facet('872f3d','M39 95 66 61 93 51 125 63 143 97 99 109Z'),
    facet('351e33','M61 102 72 69 92 59 117 71 128 102 98 111Z'),
    facet('ff5b26','M74 100V85L94 69 113 85V101L105 106 113 119 94 160 77 117 85 106Z'),
    facet('ffb836','M80 99V86L94 75 106 87 107 99 99 107 103 119 94 160 88 116 90 108Z'),
    facet('fff299','M89 100 86 91 94 81 101 91 96 104 94 128Z'),
    facet('ff611f','M92 61C54 51 97 31 89 4Q112 20 103 39L116 32Q121 52 92 61','flame'),
    facet('fff483','M92 60Q80 53 97 31L96 45 105 43Z'),
    facet('a84139','M19 109 45 122 58 134 36 131ZM124 133 137 117 168 108 151 126Z'),
    rock(47,148,.49,'bc5541','713142'),rock(153,133,.55,'d85139','743343'),
    sparkle(42,44,.64),sparkle(128,21,.76)
  ];
  const eclipse=[
    // Open rings frame the eclipse. The orbit passes behind the dark disc.
    '<circle cx="88" cy="76" r="64" fill="none" stroke="#9883e3" stroke-width="2" stroke-dasharray="45 7 3 10"/>',
    '<ellipse cx="90" cy="80" rx="91" ry="20" transform="rotate(-24 90 80)" stroke="#ccb7ff" fill="none" stroke-width="3"/>',
    '<circle cx="88" cy="76" r="48" fill="#514b9e"/><circle cx="88" cy="70" r="44" fill="#ffdb83"/><circle cx="94" cy="64" r="41" fill="#181936"/>',
    facet('9d8af4','M60 65Q93 34 127 65Q93 94 60 65'),
    facet('f3e5ff','M60 65Q93 34 127 65Q93 45 60 65'),
    '<circle cx="93" cy="64" r="14" fill="#2a235b"/>',sparkle(93,64,1.43),
    '<path d="M7 117Q21 138 115 92Q183 57 173 43" fill="none" stroke="#e8daff" stroke-width="3"/>',
    facet('403670','M10 98 62 120 82 119 75 150 40 137ZM105 119 171 85 148 131 111 150Z'),
    facet('8776cd','M10 98 62 120 75 150 43 123ZM105 119 171 85 128 132 111 150Z'),
    facet('cbb4ff','M10 98 41 93 82 119 60 125ZM105 119 147 86 171 85 123 118Z'),
    shard(35,105,.69),shard(55,116,.39),shard(148,103,.83),shard(130,115,.5),
    facet('8571ce','M79 132 93 121 108 132 93 158Z'),
    facet('dccbff','M79 132 93 121 93 158Z'),
    sparkle(156,40,1.15),sparkle(39,28,.82),sparkle(74,17,.55)
  ];
  const art=[garden,forge,eclipse][kind].join('');
  const lights=[0,1,2,3].map(i=>group(55+23*i,123-Math.abs(i-1.5)*6,.8,
    facet('fff9ab','M0-8 5 0 0 8-5 0Z','lit-fold'))).join('');
  return crest(art+lights,'0 0 180 180');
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
OrbitReview.post = () => {
  const one=selector=>document.querySelector(selector);
  one('#home h1').innerHTML=wordmark();
  one('#openSettings').innerHTML=crest(symbols.gear);
  one('#openIslands').innerHTML=landmark(0,true);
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
  one('#campaignMap').innerHTML=crest('<path stroke="#79b5a0" stroke-width="2" fill="none" stroke-dasharray="3 7" stroke-linecap="round" d="M88 88 C100 186 295 153 287 245 S85 305 93 430"/>','0 0 380 520');
  one('#campaignMap svg').setAttribute('preserveAspectRatio','none');
  document.querySelectorAll('#campaign .island').forEach((el,i)=>{
    el.insertAdjacentHTML('afterbegin',landmark(i));
    if(i<2) el.querySelector('span').insertAdjacentHTML('beforeend','<strong class="explore">Explore <i></i></strong>');
    el.querySelector('small').textContent=['Bloom','Ember','Void'][i];
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotion(){
    document.documentElement.classList.toggle('calm',reduced.matches||ui.effects.checked);
  }
  reduced.addEventListener('change',syncMotion);
  ui.effects.addEventListener('change',syncMotion);
  ui.effects.checked=state.reducedEffects;
  syncMotion();
};

OrbitReview.restore = (bloom,ember) => {
  ['.bloom-island','.ember-island'].forEach((selector,i)=>{
    document.querySelectorAll(selector+' .lit-fold').forEach((fold,j)=>fold.classList.toggle('on',j<(i?ember:bloom)));
  });
};
