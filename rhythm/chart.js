// One bar = 12 sixteenths. Hand-picked accents, from the arrangement in scripts/airmail.py.
const episodes = [
  ['Airmail','Acoustic','night/airmail.mp3','#205957','#99eccd',[[0],[0,6],[0,6],[0],[0,6],[0,6],[0],[0,6]]],
  ['Bloom','Chamber folk','rhythm/Bloom.mp3','#434452','#ffac9f',[[0,6],[0,6],[0,6],[0,6,9],[0,6],[0,6],[0,4,8],[0,6]]],
  ['Ember','Lo-fi','rhythm/Ember.mp3','#743b36','#ffae74',[[0,6],[0,6,9],[0,3,6],[0,6,9],[0,6],[0,6,9],[0,3,6],[0,6]]],
  ['Ascension','Synthwave','rhythm/Ascension.mp3','#464474','#cbbaff',[[0,6],[0,3,6],[0,6,9],[0,3,6,9],[0,6],[0,3,6],[0,6,9],[0,3,6,9]]]
];
function route(index){
  const times=[];
  for(let bar=1;bar<32;bar++){
    let accents=episodes[index][5][bar%8];
    if(bar<4) accents=index===0?[0]:[0,6];
    if(bar>=16&&bar<20) accents=[0];
    if(bar===31) accents=[0,6];
    for(const step of accents) times.push((12*bar+step)/8);
  }
  return times;
}
const windowSec=.118;
function judge(delta){
  return Math.abs(delta)>windowSec?'Miss':Math.abs(delta)<=.056?'Perfect':delta<0?'Early':'Late';
}
if(typeof module!=='undefined')module.exports={route,judge};
