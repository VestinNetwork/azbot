import test from 'node:test';
import assert from 'node:assert/strict';
import { PaperEngine, PaperError, parseUnsignedBigInt, tokensForLamports } from '../packages/core/paper-engine.mjs';
const MINT='So11111111111111111111111111111111111111112';
const buy={mint:MINT,amountLamports:'100000000',priceLamports:'200000000',tokenDecimals:9,idempotencyKey:'first-order-001'};
test('bad amount and unexpected formats rejected',()=>{
 for(const v of ['-1','1e6','0.2',' 1','01',0,'18446744073709551616']) assert.throws(()=>parseUnsignedBigInt(v,'amount'));
});
test('buy is synthetic, exact, bounded and idempotent',()=>{
 const p=new PaperEngine();
 const a=p.buy(buy);
 assert.equal(a.mode,'paper');assert.equal(a.simulated,true);assert.equal(a.quantityBaseUnits,'500000000');
 assert.equal(p.status.cashLamports,'4899995000');
 const b=p.buy(buy);assert.equal(b.id,a.id);assert.equal(b.reused,true);
 assert.equal(p.intents().length,1);
 assert.throws(()=>p.buy({...buy,amountLamports:'200000000'}),e=>e.code==='IDEMPOTENCY_CONFLICT');
});
test('buy then close updates balance and computes simulated fees correctly',()=>{
 const p=new PaperEngine();p.buy(buy);
 const sell=p.sell({mint:MINT,quantityBaseUnits:'500000000',priceLamports:'300000000',idempotencyKey:'sell-order-001'});
 assert.equal(sell.grossLamports,'150000000');
 assert.equal(sell.realizedPnlLamports,'49990000');
 assert.equal(p.positions().length,0);
 assert.equal(p.status.cashLamports,'5049990000');
});
test('risk limits and pause prevent new entries',()=>{
 const p=new PaperEngine();
 assert.throws(()=>p.buy({...buy,amountLamports:'999999999'}),e=>e.code==='RISK_SIZE');
 p.pause();
 assert.throws(()=>p.buy(buy),e=>e.code==='TRADING_PAUSED');
 assert.equal(p.status.liveTradingEnabled,false);
 assert.throws(()=>p.resume(),e=>e.code==='EXPLICIT_REVIEW_REQUIRED');
});
test('sell never invents tokens and integer arithmetic remains exact',()=>{
 const p=new PaperEngine();assert.throws(()=>p.sell({mint:MINT,quantityBaseUnits:'1',priceLamports:'1000000000',idempotencyKey:'no-position-01'}),e=>e.code==='INSUFFICIENT_TOKENS');
 assert.equal(tokensForLamports(100000000n,200000000n,9),500000000n);
});
