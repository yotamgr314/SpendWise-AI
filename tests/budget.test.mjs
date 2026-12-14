import test from 'node:test';import assert from 'node:assert/strict';import {analyzeBudget} from '../lib/budget.mjs';import handler from '../netlify/functions/budget.mjs';
const base={income:12000,other:0,start:0,years:5,goal:100000,expenses:[{amount:6000,period:1,share:50},{amount:1200,period:2,share:50}]};
test('split and normalize',()=>{const r=analyzeBudget(base);assert.equal(r.personal,3300);assert.equal(r.partner,3300);assert.equal(r.balance,8700);assert.equal(r.projected,522000);assert.equal(r.monthsToGoal,12)});
test('deficit',()=>{const r=analyzeBudget({...base,income:1000});assert.equal(r.projected,-138000);assert.equal(r.monthsToGoal,null)});
test('reject invalid share',()=>assert.throws(()=>analyzeBudget({...base,expenses:[{amount:1,period:1,share:101}]})));
test('reject invalid period',()=>assert.throws(()=>analyzeBudget({...base,expenses:[{amount:1,period:0,share:50}]})));
test('API success',async()=>{const r=await handler(new Request('https://example.test',{method:'POST',body:JSON.stringify(base)}));assert.equal(r.status,200);assert.equal((await r.json()).balance,8700)});
test('API invalid',async()=>{assert.equal((await handler(new Request('https://example.test',{method:'POST',body:'{}'}))).status,400)});
test('API method',async()=>{assert.equal((await handler(new Request('https://example.test'))).status,405)});
