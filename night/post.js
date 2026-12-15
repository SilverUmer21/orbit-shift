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
  // Each landmark carries the detail. The small folded shelves stay quiet.
  const growth=(art)=>`<g class="lit-fold">${art}</g>`;
  // A tiny post flag sets the scale. The paper folds all catch light from the left.
  const flag=(x,y,s)=>group(x,y,s,
    '<path stroke="#422e41" stroke-width="3" d="M0 0V-34"/><path stroke="#fff4c9" stroke-width="1.5" d="M-1 0V-35"/>'+
    '<g class="pennant">'+facet('fe6d54','M0-35 25-34 19-28 24-22 0-23Z')+
    facet('fff2c9','M3-32H16L9-27ZM3-31 9-26 16-31V-25H3Z')+'</g>');
  const garden=[
    // Shadow, cliff, dark seam and a single light rim.
    facet('103f48','M9 99 55 122 168 95 148 123 121 133 105 151 78 158 36 132Z'),
    facet('206763','M9 99 81 127 78 158 36 132Z'),
    facet('185557','M79 126 118 118 105 151 78 158Z'),
    facet('338976','M8 95 79 118 171 91 157 110 81 136 17 112Z'),
    facet('4db482','M8 95 80 115 82 129 17 109Z'),
    facet('78d595','M7 94 58 74 121 73 172 91 145 107 81 121Z'),
    facet('b8efab','M7 94 58 74 118 81 80 102Z'),
    facet('52af78','M46 95 98 79 147 90 107 105Z'),
    facet('a1eee1','M76 87 93 94 61 95 53 107 32 103 55 90Z'),
    facet('44b8c0','M31 103 54 106 53 132 42 153 34 141Z'),
    facet('7ce2d9','M31 103 45 104 42 153 34 141Z'),
    facet('e0fff2','M32 103 37 104 36 134Z M44 109 48 108 44 132Z','cascade'),
    facet('ffe7ac','M103 95 114 95 135 105 107 114 90 119 109 106 121 104Z'),
    flag(146,96,.75),
    leaf(93,94,-70,1.61),leaf(98,94,62,1.32),
    '<g class="lotus">',
    // Folded three-quarter bloom. Broad outer petals frame a crown of three stamens.
    facet('c23f60','M92 96Q58 82 45 32Q66 35 86 56Q99 28 130 23Q132 59 92 96Z'),
    facet('ff8790','M45 32Q65 36 86 56L92 96ZM130 23Q130 61 92 96L108 42Z'),
    facet('ffb099','M91 13Q50 52 89 89Q128 59 91 13Z'),
    facet('ffdbb3','M91 13Q50 52 89 89Z'),
    facet('da465f','M60 60Q87 37 119 61L92 84Z'),
    facet('ffae2e','M65 48 82 56 91 36 101 55 116 46 107 73 78 75Z'),
    facet('ffed8c','M65 48 82 56 91 36 91 74 79 69Z M101 55 116 46 106 68Z'),
    sparkle(91,36,.74),
    facet('e85670','M92 94Q42 95 24 46Q72 45 92 80Q116 43 151 42Q142 87 92 94Z'),
    facet('ff9c91','M24 46Q72 45 92 80L92 94ZM151 42Q141 87 92 94Z'),
    facet('ffcead','M24 46Q72 45 92 80L72 61ZM151 42Q118 40 92 80L118 58Z'),
    facet('ff7e85','M58 72Q81 69 92 61Q105 72 124 71L92 96Z'),
    facet('ffdbb5','M58 72Q81 69 92 61L92 96Z'),
    '</g>',
    leaf(138,112,197,.6),leaf(140,111,143,.45),
    growth(flower(65,106,.94)),growth(flower(145,100,.78)),
    growth(flower(23,94,.72)),growth(flower(90,111,.86))
  ];
  const forge=[
    '<circle cx="76" cy="67" r="51" fill="#fc7742"/>',
    facet('ffb047','M25 64A51 51 0 0 1 127 64Z'),
    facet('ffe183','M36 35A51 51 0 0 1 116 35Z'),
    // Back wall and the low stepped basalt shelf.
    facet('7b3540','M18 100 38 64 58 83 121 89 151 61 166 101Z'),
    facet('bd4c39','M18 100 38 64 39 92ZM135 87 151 61 150 92Z'),
    facet('452338','M10 101 89 121 171 98 151 127 131 133 109 151 85 157 42 134Z'),
    facet('762c3b','M10 101 89 121 85 157 42 134Z'),
    facet('a43d37','M9 98 89 114 172 96 150 116 90 134 26 115Z'),
    facet('ff9950','M8 98 86 76 172 96 91 120Z'),
    facet('ffda7d','M8 98 86 76 62 101 90 119Z'),
    // A ridge roof, one stack and a single warm opening.
    facet('522439','M103 74V34L120 29 131 35V88Z'),
    facet('aa4238','M103 68V34L120 29V73Z'),
    facet('ff9360','M100 31 119 25 134 31 118 37Z'),
    facet('742c36','M100 31 118 37 134 31 133 38 118 45 100 39Z'),
    facet('55273a','M40 99V69L76 44 103 45 137 69V98L100 110Z'),
    facet('95413b','M40 98V69L76 44 103 45 70 71 70 106Z'),
    facet('cd513a','M32 70 65 41 100 37 65 75Z'),
    facet('ff9161','M32 70 65 41 100 37 69 47Z'),
    facet('762638','M65 75 100 37 145 68 134 72 100 48 74 78Z'),
    facet('ff9a4c','M76 105V84Q76 67 100 56Q126 67 126 84V103L101 110Z'),
    facet('321e31','M82 107V85Q82 70 100 62Q120 71 120 85V106Z'),
    facet('ff672e','M101 107C84 107 83 93 88 84L92 92Q90 78 104 67Q102 81 112 87L115 82Q122 102 101 107Z','flame'),
    facet('fff08b','M100 106Q88 101 99 84L101 93 106 86Q115 104 100 106Z'),
    facet('f95629','M83 103 120 103 95 116 107 124 86 161 80 124 71 115Z'),
    facet('ffcc49','M90 103 112 103 87 116 99 124 86 161 85 124 78 115Z'),
    ...[[44,87],[52,89],[60,91],[128,87]].map(([x,y])=>growth(group(x,y,1,facet('ffe77e','M0 0V-10L4-12V0Z'))))
  ];
  const eclipse=[
    // A single continuous orbit slips behind the crescent.
    '<ellipse cx="90" cy="80" rx="87" ry="19" transform="rotate(-22 90 80)" fill="none" stroke="#9691da" stroke-width="3"/>',
    '<circle cx="90" cy="73" r="56" fill="#514b90"/><circle cx="90" cy="69" r="53" fill="#ffda85"/><circle cx="100" cy="61" r="47" fill="#191e40"/>',
    facet('8b7bce','M63 64Q98 33 134 64Q98 95 63 64'),
    facet('e3d6ff','M63 64Q98 33 134 64Q98 47 63 64'),
    '<circle cx="98" cy="63" r="14" fill="#292952"/>',sparkle(98,63,1.32),
    '<path d="M9.3 112.6A87 19 -22 0 0 170.7 47.4" fill="none" stroke="#f2e1ff" stroke-width="3"/>',
    facet('393366','M17 99 90 125 162 99 134 136 90 155 43 135Z'),
    facet('6558a5','M17 99 90 125 90 155 43 135Z'),
    facet('a696e3','M17 99 90 120 162 99 132 123 90 133 46 123Z'),
    shard(37,108,.69),shard(142,109,.66),
    facet('5a5299','M46 108 89 120 133 107 114 125 90 133 68 124Z'),
    facet('d7ceff','M83 118 98 118 100 121H80ZM78 123H102L106 126H74ZM72 128H108L112 132H68Z'),
    facet('9684d6','M79 138 90 133 101 138 90 163Z'),
    facet('dbceff','M79 138 90 133 90 163Z')
  ];
  return crest([garden,forge,eclipse][kind].join(''),'0 0 180 180');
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
