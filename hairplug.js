const region=document.querySelector('section')
const catalog=JSON.parse(document.getElementById('data').textContent)
const currency=region.querySelector('select')
const basket=new Map()
const prices={USD:1,AED:3.67,GBP:0.79,SAR:3.75}
const fmt=n=>new Intl.NumberFormat('en',{style:'currency',currency:currency.value}).format(n*prices[currency.value]/100)
let group='All'
function render(){
  region.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group))
  region.querySelector('.grid').innerHTML=catalog.map(([name,kind,cents],i)=>group==='All'||group===kind?
    '<article><svg class="art" viewBox="0 0 180 110" aria-hidden="true"><rect width="180" height="110" rx="16" fill="'+['#e3d6bb','#cadbd6','#e9c6bf'][i%3]+'"/><path fill="none" stroke="#153d42" stroke-width="5" d="'+region.dataset.shape+'"/></svg><h3>'+name+'</h3>'+fmt(cents)+'<br><button data-add="'+i+'">'+region.dataset.add+'</button></article>':'').join('')
  let total=0
  region.querySelector('.receipt').innerHTML=Array.from(basket,([i,n])=>{
    const [name,,cents]=catalog[i]
    total+=cents*n
    return '<div>'+name+' × '+n+' · '+fmt(cents*n)+' <button aria-label="Remove one '+name+'" data-remove="'+i+'">−</button></div>'
  }).join('')+'<strong>'+region.dataset.total+' '+fmt(total)+'</strong>'
  region.querySelector('output').textContent=''
  region.querySelector('[data-review]').disabled=!basket.size
}
region.onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  const d=btn.dataset
  if(d.review!==undefined){
    region.querySelector('output').textContent=region.dataset.note+'\n'+region.querySelector('.receipt strong').textContent
    return
  }
  if(d.group)group=d.group
  if(d.add!==undefined||d.remove!==undefined){
    const id=Number(d.add??d.remove)
    const n=(basket.get(id)||0)+(d.add!==undefined?1:-1)
    if(n)basket.set(id,n)
    else basket.delete(id)
  }
  render()
}
currency.onchange=render
render()
