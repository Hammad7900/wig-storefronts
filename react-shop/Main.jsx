import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter,Link,Routes,Route,useParams} from 'react-router-dom'
import ProductCard from './ProductCard'
import {CurrencyProvider,useCurrency} from './CurrencyContext'
import {Cart, useCart} from './CartContext'
import './style.css'
function Detail({products}){
 const {id}=useParams()
 const item=products.find(p=>p.id===id)
 const {formatPrice}=useCurrency()
 const {addToCart}=useCart()
 if(!item)return <Link to="/">Back to collection</Link>
 return <article className="my-6 grid sm:grid-cols-2 gap-6 items-center">
  <img src={item.images[0]} alt={item.title}/><div>
  <h2 className="text-3xl font-serif">{item.title}</h2>
  {item.variants.map(v=><button className="block my-3" key={v.id} onClick={()=>addToCart(item,v)}>Add {v.title} · {formatPrice(v.price)}</button>)}
  <Link to="/">Back to collection</Link></div></article>
}
function Shop(){
 const [products,setProducts]=useState([])
 const [lines,setLines]=useState([])
 const [status,setStatus]=useState('')
 const [total,setTotal]=useState(null)
 const {currency,setCurrency,currencies,formatPrice}=useCurrency()
 useEffect(()=>{fetch('/catalog').then(r=>r.json()).then(setProducts).catch(()=>setStatus('Catalogue unavailable'))},[])
 function change(p,v,delta=1){
  setTotal(null)
  setLines(prev=>{
   const match=x=>x.id===p.id&&x.variant===v.id
   const qty=Math.min(20,(prev.find(match)?.qty||0)+delta)
   const rest=prev.filter(x=>!match(x))
   return qty?[...rest,{id:p.id,variant:v.id,qty,label:p.title+' '+v.title}]:rest
  })
 }
 async function review(){
  try{
   const res=await fetch('/quote',{method:'POST',body:JSON.stringify(lines)})
   if(!res.ok)throw Error()
   setTotal((await res.json()).cents/100)
  }catch{setStatus('Check your selections and retry.')}
 }
 return <Cart.Provider value={{addToCart:change}}>
 <main className="max-w-5xl mx-auto px-5 py-10">
 <header className="flex items-center justify-between"><Link to="/">STUDIO / HAIR</Link>
 <select aria-label="Display currency" value={currency} onChange={e=>setCurrency(e.target.value)}>{Object.keys(currencies).map(c=><option key={c}>{c}</option>)}</select></header>
 <h1 className="font-serif text-4xl my-10">The texture edit</h1><p role="status">{status}</p>
 <Routes><Route path="/" element={<div className="grid grid-cols-2 md:grid-cols-4 gap-4">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div>}/>
 <Route path="/product/:id" element={<Detail products={products}/>}/></Routes>
 <section className="p-5 my-6 bg-white rounded-lg" aria-live="polite"><h2 className="text-xl font-serif">Shopping bag</h2>
 {lines.map(x=><div key={x.id+x.variant} className="flex items-center gap-2 my-3 flex-wrap">{x.label} × {x.qty}
 <button aria-label={'Remove one '+x.label} onClick={()=>change(x,{id:x.variant},-1)}>−</button></div>)}
 {lines.length?<button onClick={review}>Get subtotal</button>:<p>Select a style to begin.</p>}
 {total!==null&&<p>Subtotal · {formatPrice(total)}</p>}
 </section><p>Sample pricing and currency rates. No orders or payments.</p>
 </main></Cart.Provider>
}
createRoot(document.getElementById('root')).render(<HashRouter><CurrencyProvider><Shop/></CurrencyProvider></HashRouter>)
