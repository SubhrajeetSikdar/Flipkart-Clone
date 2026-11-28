/** Minimal dependency-free Node backend for the storefront demo. */
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=__dirname,PORT=Number(process.env.PORT)||3000;
const products=require('./data/products.json');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
function send(res,status,body,type='application/json; charset=utf-8'){res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});res.end(body)}
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(req.method==='GET'&&url.pathname==='/api/health')return send(res,200,JSON.stringify({ok:true,service:'ShopSmart demo API',time:new Date().toISOString()}));
 if(req.method==='GET'&&url.pathname==='/api/products'){let q=(url.searchParams.get('q')||'').toLowerCase(),cat=url.searchParams.get('category');let result=products.filter(p=>(!q||`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q))&&(!cat||cat==='All'||p.category===cat));return send(res,200,JSON.stringify(result));}
 if(req.method==='GET'&&url.pathname==='/api/categories')return send(res,200,JSON.stringify([...new Set(products.map(p=>p.category))]));
 if(req.method==='POST'&&url.pathname==='/api/feedback'){let chunks=[];req.on('data',c=>{if(chunks.length<10)chunks.push(c)});req.on('end',()=>{try{let body=JSON.parse(Buffer.concat(chunks).toString()||'{}');if(typeof body.message!=='string'||body.message.trim().length<3)return send(res,400,JSON.stringify({error:'Feedback must be at least 3 characters.'}));send(res,202,JSON.stringify({accepted:true,note:'Demo endpoint: feedback is not persisted.'}));}catch{return send(res,400,JSON.stringify({error:'Invalid JSON.'}))}});return;}
 let pathname=decodeURIComponent(url.pathname),file=path.join(ROOT,pathname==='/'?'index.html':pathname);
 if(!file.startsWith(ROOT))return send(res,403,JSON.stringify({error:'Forbidden'}));fs.readFile(file,(err,data)=>{if(err)return send(res,404,'Not found','text/plain; charset=utf-8');send(res,200,data,mime[path.extname(file)]||'application/octet-stream')});
});server.listen(PORT,()=>console.log(`ShopSmart demo running at http://localhost:${PORT}`));
