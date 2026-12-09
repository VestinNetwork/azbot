const API='http://127.0.0.1:4010/api/v1';
const $=s=>document.querySelector(s);
const notice=m=>{$('#notice').textContent=m;};
const lamports=v=>(Number(v)/1e9).toFixed(5);
const mintShort=s=>s.slice(0,5)+'…'+s.slice(-5);
const textEl=(tag,cls,value)=>{const el=document.createElement(tag);el.className=cls;el.textContent=value;return el;};
async function request(path,options){const res=await fetch(API+path,options);const value=await res.json();if(!res.ok)throw new Error(value.error?.message||'API unavailable');return value.data;}
function mkOrder(o){const el=textEl('div','order','');const a=textEl('div','','');a.append(textEl('strong','',o.side.toUpperCase()+' · '+mintShort(o.mint)),textEl('small','',o.state+' · SIMULATED'));el.append(a,textEl('small','',o.quantityBaseUnits+' base units'));return el;}
function mkPosition(p){const el=textEl('div','position','');const a=textEl('div','','');a.append(textEl('strong','',mintShort(p.mint)),textEl('small','',p.quantityBaseUnits+' base units'));const b=textEl('button','sell','Sell all (paper)');b.type='button';b.addEventListener('click',()=>sellAll(p));el.append(a,b);return el;}
async function refresh(){
 try{
 const [status,positions,orders]=await Promise.all([request('/status'),request('/positions'),request('/orders')]);
 $('#balance').textContent=lamports(status.cashLamports)+' SOL';
 $('#count').textContent=String(status.openPositions);
 $('#mode').textContent=status.paused?'PAUSED':'ENABLED';
 $('#pause').disabled=status.paused;$('#pause').textContent=status.paused?'Entries paused':'Pause new paper entries';
 $('#positions-list').replaceChildren(...(positions.length?positions.map(mkPosition):[textEl('p','empty','Belum ada posisi simulasi.')]));
 $('#orders').replaceChildren(...(orders.length?orders.slice().reverse().map(mkOrder):[textEl('p','empty','Belum ada order.')]));
 }catch(e){notice('API belum tersedia. Jalankan npm run dev:api di terminal lain. '+e.message);}
}
$('#buy-form').addEventListener('submit',async e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 try {
 const result=await request('/paper/buy',{method:'POST',headers:{'content-type':'application/json','Idempotency-Key':crypto.randomUUID()},
 body:JSON.stringify({mint:String(d.get('mint')).trim(),amountLamports:BigInt(Math.round(Number(d.get('sol'))*1e9)).toString(),
 priceLamports:BigInt(Math.round(Number(d.get('price'))*1e9)).toString(),tokenDecimals:9})});
 notice('Paper buy recorded: '+result.id+' — SIMULATED ONLY');await refresh();
 }catch(err){notice(err.message);}
});
async function sellAll(p){try{
 const result=await request('/paper/sell',{method:'POST',headers:{'content-type':'application/json','Idempotency-Key':crypto.randomUUID()},body:JSON.stringify({mint:p.mint,quantityBaseUnits:p.quantityBaseUnits,priceLamports:p.lastPriceLamports})});
 notice('Paper sell recorded: '+result.id+' — SIMULATED ONLY');await refresh();
 }catch(err){notice(err.message);}}
$('#pause').addEventListener('click',async()=>{if(!confirm('Pause all new paper buys until the local API is restarted?'))return;try{await request('/paper/pause',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});notice('Paper entries paused');await refresh();}catch(e){notice(e.message);}});
$('#refresh').addEventListener('click',refresh);refresh();
