'use strict';
const assert = require('node:assert/strict');
const M = require('./math.js');
function approx(a,b,t=1e-9){assert.ok(Math.abs(a-b)<t, a+' != '+b)}
const p=M.pizzaCompare(32,24);approx(p.big,256*Math.PI);approx(p.small,288*Math.PI);assert.equal(p.winner,'small');approx((p.small-p.big)/p.big*100,12.5);
assert.equal(M.pizzaCompare(40,10).winner,'big');
assert.equal(M.pizzaCompare(20,20).winner,'small');
assert.equal(M.pizzaCompare(Math.sqrt(2)*10,10).winner,'equal');
assert.equal(M.pizzaCompare(0,0).winner,'equal');
assert.throws(()=>M.pizzaCompare(-1,20),RangeError);
assert.deepEqual(M.fraction(6,12),{n:6,d:12,rn:1,rd:2,percent:50});
assert.deepEqual(M.fraction(0,12),{n:0,d:12,rn:0,rd:1,percent:0});
assert.deepEqual(M.fraction(12,12),{n:12,d:12,rn:1,rd:1,percent:100});
assert.equal(M.fraction(1,3).rd,3);
assert.throws(()=>M.fraction(13,12),RangeError);
assert.throws(()=>M.fraction(1,0),RangeError);
const d=M.discounts(1000,50,20);approx(d.final,400);approx(d.saving,600);approx(d.effective,60);
for(const [price,a,b,final,pct] of [[1000,0,0,1000,0],[1000,100,20,0,100],[1000,20,100,0,100],[999,10,0,899.1,10],[0,30,40,0,58],[1000000,1,1,980100,1.99]]) {const x=M.discounts(price,a,b);approx(x.final,final);approx(x.effective,pct);approx(x.saving,price-final)}
assert.throws(()=>M.discounts(10,110,0),RangeError);
console.log('PASS: pizza areas, winners, fractions, sequential discounts, boundaries');
