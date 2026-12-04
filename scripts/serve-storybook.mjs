import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
const root=resolve('storybook-static')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.wasm':'application/wasm'}
createServer((req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)
    const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname))
    if(!path.startsWith(root+sep)||!statSync(path).isFile()){res.writeHead(404).end('Not found');return}
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'})
    createReadStream(path).pipe(res)
  }catch{res.writeHead(404).end('Not found')}
}).listen(6006,'127.0.0.1')
