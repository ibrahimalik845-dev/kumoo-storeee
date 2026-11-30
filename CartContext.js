'use client';
import {createContext,useContext,useEffect,useState} from 'react';
import {products} from '@/lib/products';
const C=createContext(null);
export const useCart=()=>useContext(C);
export function CartProvider({children}){
 const [items,setItems]=useState([]);const [ready,setReady]=useState(false);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('kumo-cart')||'[]'))}catch(e){}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('kumo-cart',JSON.stringify(items))}catch(e){}},[items,ready]);
 const same=(x,s,z)=>x.slug===s&&x.size===z;
 const add=(slug,size)=>setItems(a=>a.some(x=>same(x,slug,size))?a.map(x=>same(x,slug,size)?{...x,qty:Math.min(10,x.qty+1)}:x):[...a,{slug,size,qty:1}]);
 const setQty=(slug,size,q)=>setItems(a=>a.map(x=>same(x,slug,size)?{...x,qty:Math.max(1,Math.min(10,q))}:x));
 const remove=(slug,size)=>setItems(a=>a.filter(x=>!same(x,slug,size)));
 const lines=items.map(i=>({...i,product:products.find(p=>p.slug===i.slug)})).filter(l=>l.product);
 const count=lines.reduce((s,l)=>s+l.qty,0),subtotal=lines.reduce((s,l)=>s+l.qty*l.product.price,0);
 return <C.Provider value={{lines,count,subtotal,add,setQty,remove,clear:()=>setItems([])}}>{children}</C.Provider>;
}
