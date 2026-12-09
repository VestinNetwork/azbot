/**
 * Development-only, loopback API. No keys, live signing, or external API integration.
 * Set AZBOT_HOST=127.0.0.1; never expose this unauthenticated service publicly.
 */
import { createServer } from 'node:http';
import { PaperEngine, PaperError, validMint } from '../../packages/core/paper-engine.mjs';
import {evaluateExit} from '../../packages/core/strategy-engine.mjs';
const engine = new PaperEngine();
const port = Number(process.env.AZBOT_API_PORT || 4010);
const host = '127.0.0.1';
const allowedOrigin = `http://127.0.0.1:${Number(process.env.AZBOT_WEB_PORT || 3000)}`;
const json = (res, status, data) => { const body = JSON.stringify(data); res.writeHead(status, {
  'content-type': 'application/json; charset=utf-8', 'content-length': Buffer.byteLength(body),
  'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'access-control-allow-origin': allowedOrigin,
  'vary': 'Origin', 'content-security-policy': "default-src 'none'" }); res.end(body); };
const forbiddenHeaders = ['authorization', 'cookie', 'x-api-key'];
export function createPaperApi({paper = engine} = {}) {
  return createServer(async (req, res) => {
    if (req.headers.origin && req.headers.origin !== allowedOrigin) return json(res, 403, {error:{code:'ORIGIN_DENIED',message:'Invalid browser origin'}});
    if (forbiddenHeaders.some(h => h in req.headers)) return json(res, 400, {error:{code:'CREDENTIALS_UNSUPPORTED',message:'This demo does not accept credentials'}});
    if (req.method === 'OPTIONS') {res.writeHead(204,{ 'access-control-allow-origin': allowedOrigin,'access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'Content-Type,Idempotency-Key' });return res.end();}
    const path = new URL(req.url || '/', 'http://127.0.0.1').pathname;
    try {
      if (req.method === 'GET' && path === '/api/v1/health') return json(res, 200, {data:{status:'ok',mode:'paper',liveTradingEnabled:false}});
      if (req.method === 'GET' && path === '/api/v1/status') return json(res, 200, {data:paper.status});
      if (req.method === 'GET' && path === '/api/v1/positions') return json(res, 200, {data:paper.positions()});
      if (req.method === 'GET' && path === '/api/v1/orders') return json(res, 200, {data:paper.intents()});
      if (req.method === 'GET' && path === '/api/v1/events') return json(res, 200, {data:paper.events()});
      if (req.method === 'GET' && path === '/api/v1/tokens/example') return json(res, 200, {data:{mint:'So11111111111111111111111111111111111111112',mode:'paper',risk:'NOT_SCANNED',source:'fixture',notTradableAsLive:true}});
      if (req.method === 'POST' && ['/api/v1/paper/buy','/api/v1/paper/sell','/api/v1/paper/pause','/api/v1/paper/strategy/evaluate'].includes(path)) {
        if ((req.headers['content-type']||'').split(';')[0] !== 'application/json') throw new PaperError('CONTENT_TYPE_REQUIRED','application/json required');
        let body=''; for await (const part of req) { body += part.toString(); if (body.length > 10_000) throw new PaperError('BODY_TOO_LARGE','Body exceeds size limit'); }
        const data=JSON.parse(body);
        if (path.endsWith('/pause')) return json(res,200,{data:paper.pause({reason:'local demo operator'})});
        if (path.endsWith('/evaluate')) {
          const position=paper.positions().find(p=>p.mint===data.mint);
          if(!position) throw new PaperError('POSITION_NOT_FOUND','No open paper position for mint');
          return json(res,200,{data:evaluateExit(position,data)});
        }
        const idempotencyKey=req.headers['idempotency-key'];
        if (typeof idempotencyKey !== 'string') throw new PaperError('INVALID_IDEMPOTENCY_KEY','Idempotency-Key header required');
        const result=path.endsWith('/buy') ? paper.buy({...data,idempotencyKey}) : paper.sell({...data,idempotencyKey});
        return json(res,201,{data:result});
      }
      return json(res,404,{error:{code:'NOT_FOUND',message:'Route not found'}});
    } catch(error) {
      if (error instanceof SyntaxError) return json(res,400,{error:{code:'INVALID_JSON',message:'Invalid JSON request'}});
      if (error instanceof PaperError) return json(res,422,{error:{code:error.code,message:error.message}});
      console.error('Paper API internal error:',error.name);
      return json(res,500,{error:{code:'INTERNAL_ERROR',message:'Request failed'}});
    }
  });
}
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  createPaperApi().listen(port,host,()=>console.log(`AZBOT PAPER API on http://${host}:${port} (loopback only; no live trades)`));
}
