/** Loopback-only static paper dashboard; no production authentication or custody. */
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join,dirname} from 'node:path';
const root=dirname(fileURLToPath(import.meta.url));
const assets=new Map([['/','index.html'],['/app.js','app.js'],['/style.css','style.css']]);
const mime={'html':'text/html; charset=utf-8','js':'text/javascript; charset=utf-8','css':'text/css; charset=utf-8'};
const server=createServer(async(req,res)=>{
 const filename=assets.get(new URL(req.url||'/', 'http://localhost').pathname);
 if(!filename){res.writeHead(404);return res.end('Not Found');}
 try{const bytes=await readFile(join(root,filename));res.writeHead(200,{'content-type':mime[filename.split('.').at(-1)],'content-security-policy':"default-src 'self'; connect-src 'self' http://127.0.0.1:4010; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'",'x-content-type-options':'nosniff'});res.end(bytes);}
 catch{res.writeHead(500);res.end('Asset unavailable');}
});
const port=Number(process.env.AZBOT_WEB_PORT||3000);server.listen(port,'127.0.0.1',()=>console.log(`AZBOT paper dashboard: http://127.0.0.1:${port}`));
