import {createContext,useContext,useEffect,useState} from 'react'
const Ctx=createContext(null)
export const useCart=()=>useContext(Ctx)
const load=()=>{try{const v=JSON.parse(localStorage.getItem('cart'));return Array.isArray(v)?v:[]}catch{return []}}
export function CartProvider({children}){
  const [items,setItems]=useState(load)
  useEffect(()=>{try{localStorage.setItem('cart',JSON.stringify(items))}catch{/* حافظه در دسترس نیست */}},[items])
  const add=p=>setItems(s=>s.some(i=>i.id===p.id)?s.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...s,{id:p.id,title:p.title,price:p.price,qty:1}])
  const remove=id=>setItems(s=>s.filter(i=>i.id!==id))
  const count=items.reduce((n,i)=>n+i.qty,0),total=items.reduce((n,i)=>n+i.qty*i.price,0)
  return <Ctx.Provider value={{items,add,remove,count,total}}>{children}</Ctx.Provider>
}
