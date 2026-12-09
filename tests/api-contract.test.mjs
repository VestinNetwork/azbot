import test from 'node:test';
import assert from 'node:assert/strict';
import { createPaperApi } from '../apps/api/server.mjs';
import { PaperEngine } from '../packages/core/paper-engine.mjs';
const MINT='So11111111111111111111111111111111111111112';
test('API is paper-only and rejects credential leakage and duplicate trade', async()=>{
 const server=createPaperApi({paper:new PaperEngine()});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const port=server.address().port, base=`http://127.0.0.1:${port}`;
 try {
  const status=await (await fetch(base+'/api/v1/status')).json();
  assert.equal(status.data.mode,'paper');assert.equal(status.data.liveTradingEnabled,false);
  const payload={mint:MINT,amountLamports:'100000000',priceLamports:'200000000',tokenDecimals:9};
  const headers={'content-type':'application/json','idempotency-key':'api-order-123'};
  const req=()=>fetch(base+'/api/v1/paper/buy',{method:'POST',headers,body:JSON.stringify(payload)});
  let r=await req();assert.equal(r.status,201);const a=await r.json();
  r=await req();assert.equal(r.status,201);const b=await r.json();
  assert.equal(a.data.id,b.data.id);assert.equal(b.data.reused,true);
  const orders=await (await fetch(base+'/api/v1/orders')).json();assert.equal(orders.data.length,1);
  r=await fetch(base+'/api/v1/paper/buy',{method:'POST',headers:{...headers,authorization:'Bearer nope'},body:JSON.stringify(payload)});assert.equal(r.status,400);
  r=await fetch(base+'/api/v1/paper/buy',{method:'POST',headers:{...headers,origin:'https://untrusted.example'},body:JSON.stringify(payload)});assert.equal(r.status,403);
 } finally { await new Promise(resolve=>server.close(resolve)); }
});
