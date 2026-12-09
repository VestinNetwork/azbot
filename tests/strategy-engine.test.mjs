import test from 'node:test';
import assert from 'node:assert/strict';
import {PaperEngine} from '../packages/core/paper-engine.mjs';
import {evaluateExit} from '../packages/core/strategy-engine.mjs';
const mint='So11111111111111111111111111111111111111112';
function setup(){const p=new PaperEngine();p.buy({mint,amountLamports:'100000000',priceLamports:'200000000',tokenDecimals:9,idempotencyKey:'strategy-buy-001'});return p.positions()[0];}
test('paper target triggers only on hypothetical increase',()=>{
 const p=setup();const d=evaluateExit(p,{priceLamports:'300000000'});assert.equal(d.trigger,'TAKE_PROFIT');assert.equal(d.shouldExit,true);
});
test('loss and trailing rules generate deterministic signals',()=>{
 const p=setup();assert.equal(evaluateExit(p,{priceLamports:'100000000'}).trigger,'STOP_LOSS');
 assert.equal(evaluateExit(p,{priceLamports:'220000000',peakPriceLamports:'300000000',trailingStopBps:1500}).trigger,'TRAILING_STOP');
});
test('absent signal and invalid prices fail closed',()=>{
 const p=setup();assert.equal(evaluateExit(p,{priceLamports:'210000000'}).shouldExit,false);
 assert.throws(()=>evaluateExit(p,{priceLamports:'0'}),e=>e.code==='INVALID_PRICE');
 assert.throws(()=>evaluateExit(p,{priceLamports:'210000000',takeProfitBps:-1}),e=>e.code==='INVALID_STRATEGY');
 assert.throws(()=>evaluateExit(p,{priceLamports:'210000000',peakPriceLamports:'100000000'}),e=>e.code==='INVALID_PEAK');
});
