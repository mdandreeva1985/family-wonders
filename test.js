'use strict';
const assert=require('node:assert/strict');
const F=require('./math.js');
const unique=x=>new Set(x.map(v=>v.id)).size;
const allAges=['young','older'];
for(const age of allAges){
  const n=age==='young'?5:7;
  for(const spot of F.spots){
    const h=F.hunt(age,spot.id,()=>0);assert.equal(h.length,n);assert.equal(unique(h),n);assert.equal(h.at(-1).id,spot.id);assert.equal(h.at(-1).last,true);assert.ok(h.slice(0,-1).every(x=>!x.last));assert.ok(h.every((x,i)=>x.number===i+1&&x.clue.length>0&&x.spot.length>0));
    const again=F.hunt(age,spot.id,()=>0,h);assert.notDeepEqual(again,h);assert.equal(unique(again),n);
  }
  for(let i=0;i<100;i++){
    const c=F.makeCharades(age),cal=F.makeCalendar(age);assert.equal(c.length,age==='young'?8:12);assert.equal(unique(c),c.length);assert.equal(unique(cal),7);assert.equal(cal.length,7);
    if(age==='young')assert.ok([...c,...cal].every(x=>x.age==='all'));
    for(let d=0;d<7;d++){const newCal=F.replaceIdea(age,cal,d);assert.equal(unique(newCal),7);assert.notEqual(newCal[d].id,cal[d].id);assert.deepEqual(newCal.filter((_,k)=>k!==d),cal.filter((_,k)=>k!==d));}
  }
  const c=F.makeCharades(age,()=>0),cal=F.makeCalendar(age,()=>0);
  assert.notDeepEqual(F.makeCharades(age,()=>0,c),c);assert.notDeepEqual(F.makeCalendar(age,()=>0,cal),cal);
}
assert.throws(()=>F.hunt('young','missing'),RangeError);assert.throws(()=>F.hunt('adult','toys'),RangeError);assert.throws(()=>F.pick([],1),RangeError);assert.throws(()=>F.replaceIdea('young',F.makeCalendar('young'),7),RangeError);assert.throws(()=>F.pick([1,2],1,()=>1),RangeError);
console.log('PASS: every age and gift location, unique randomized cards, safe final gift, all reroll options and invalid inputs');
