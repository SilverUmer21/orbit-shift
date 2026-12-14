const assert=require('node:assert/strict');
const {route,judge}=require('../rhythm/chart.js');
assert.equal(judge(.056),'Perfect');
assert.equal(judge(-.118),'Early');
assert.equal(judge(.118),'Late');
assert.equal(judge(-.119),'Miss');
for(const [i,n] of [47,64,72,80].entries()){
  const chart=route(i);
  assert.equal(chart.length,n);
  assert.equal(chart[0],1.5);
  assert.equal(chart.at(-1),47.25);
  for(const [j,t] of chart.entries()){
    assert.equal(t*8,Math.round(t*8));
    if(j)assert(t-chart[j-1]>=.375);
    for(const fps of [20,30,60,120])assert.equal(judge(Math.ceil(t*fps)/fps-t),'Perfect');
  }
}
console.log('PASS four song charts, beat spacing, timing limits and frame quantization');
