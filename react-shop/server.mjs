import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
const dist=fileURLToPath(new URL('./dist/', import.meta.url))
const products=['Soft waves','Coils','Silk bob','Chestnut curls'].map((title,i)=>({
 id:'style-'+i,title,type:'Studio collection',price:95+i*10,
 images:['/look-'+i+'.svg','/look-'+((i+1)%4)+'.svg'],
 variants:[{id:'short',title:'14″',price:95+i*10},{id:'long',title:'20″',price:125+i*10}]
}))
const types={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml','.css':'text/css'}
export function quote(lines){
 if(!Array.isArray(lines)||!lines.length||lines.length>12)throw Error()
 return lines.reduce((sum,item)=>{
  const variant=products.find(p=>p.id===item.id)?.variants.find(v=>v.id===item.variant)
  if(!variant||!Number.isInteger(item.qty)||item.qty<1||item.qty>20)throw Error()
  return sum+variant.price*item.qty*100
 },0)
}
export const server=createServer(async(req,res)=>{
 const json=(data,status=200)=>{res.writeHead(status,{'content-type':'application/json'});res.end(JSON.stringify(data))}
 try{
  const pathname=req.url.split('?')[0]
  if(req.method==='GET'&&pathname==='/catalog')return json(products)
  if(req.method==='POST'&&pathname==='/quote'){
   let raw=''
   for await(const chunk of req){raw+=chunk;if(raw.length>8192)return json({error:'Too large'},413)}
   return json({cents:quote(JSON.parse(raw)),currency:'USD'})
  }
  const file=resolve(dist,pathname==='/'?'index.html':'.'+pathname)
  const type=types[extname(file)]
  if(!type||req.method!=='GET'||!file.startsWith(resolve(dist)+sep))return json({error:'Missing'},404)
  const bytes=await readFile(file)
  res.writeHead(200,{'content-type':type})
  res.end(bytes)
 }catch{json({error:'Check the items and quantities'},400)}
})
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))
 server.listen(4170,'127.0.0.1',()=>console.log('Open loopback port 4170'))
