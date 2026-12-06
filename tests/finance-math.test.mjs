import test from 'node:test';
import assert from 'node:assert/strict';
import {sipValue,emiValue} from '../app/finance-math.mjs';
test('zero rate',()=>{assert.equal(sipValue(10000,0,180),1800000);assert.equal(emiValue(120000,0,12),10000)});
test('SIP matches independent monthly recurrence',()=>{let v=0;for(let i=0;i<180;i++)v=(v+10000)*1.01;assert.ok(Math.abs(sipValue(10000,.01,180)-v)<.001)});
test('EMI amortizes balance',()=>{let b=1500000;const e=emiValue(b,.09/12,180);for(let i=0;i<180;i++)b=b*(1+.09/12)-e;assert.ok(Math.abs(b)<.001)});
test('supported upper limits finite',()=>{assert.ok(Number.isFinite(sipValue(1e8,.05,600)));assert.ok(Number.isFinite(emiValue(1e8,.05,600)))});
