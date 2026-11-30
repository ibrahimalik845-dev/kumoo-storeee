'use client';
import Link from 'next/link';import {useState} from 'react';import {SIZES,price} from '@/lib/products';import {useCart} from './CartContext';
export default function ProductView({p}){
 const [img,setImg]=useState(0);const [size,setSize]=useState(null);const [msg,setMsg]=useState('');const {add}=useCart();
 const onAdd=()=>{if(!size){setMsg('Select a size to add this hoodie to your cart.');return}add(p.slug,size);setMsg(`Added: ${p.name}, ${p.colour}, size ${size}.`)};
 return <div className="mx-auto max-w-7xl px-5 md:px-10 pt-8 grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-20">
  <div className="md:grid md:grid-cols-[84px_1fr] gap-4">
   <div className="hidden md:flex flex-col gap-3">{p.images.map((s,i)=><button key={s} onClick={()=>setImg(i)} aria-label={`View image ${i+1}`} className={`aspect-[3/4] overflow-hidden border ${i===img?'border-ink':'border-transparent opacity-60'}`}><img src={s} alt="" className="h-full w-full object-cover"/></button>)}</div>
   <div><div className="aspect-[4/5] overflow-hidden bg-beige/30"><img src={p.images[img]} alt={`KUMO ${p.name} in ${p.colour}, view ${img+1}`} className="h-full w-full object-cover"/></div>
   <div className="flex gap-2 mt-3 md:hidden">{p.images.map((s,i)=><button key={s} onClick={()=>setImg(i)} aria-label={`View image ${i+1}`} className={`w-16 aspect-[3/4] overflow-hidden border ${i===img?'border-ink':'border-transparent opacity-60'}`}><img src={s} alt="" className="h-full w-full object-cover"/></button>)}</div></div>
  </div>
  <div className="md:pt-6"><p className="text-sm text-stone">{p.sku}</p><h1 className="text-4xl md:text-5xl font-light mt-2">{p.name}</h1><p className="mt-1 text-stone">{p.colour}</p>
   <p className="mt-6 text-2xl">{price(p.price)}</p><p className="mt-8 text-[15px] leading-relaxed text-ink/80">{p.desc}</p>
   <div className="mt-10 flex justify-between text-sm"><span>Size{size?`: ${size}`:''}</span><Link href="/size-guide" className="underline underline-offset-4">Size guide</Link></div>
   <div className="mt-3 grid grid-cols-3 gap-3" role="radiogroup" aria-label="Size">{SIZES.map(s=><button key={s.code} role="radio" aria-checked={size===s.code} onClick={()=>{setSize(s.code);setMsg('')}} className={`py-4 border text-sm transition-colors ${size===s.code?'bg-ink text-bone border-ink':'border-ink/30 hover:border-ink'}`}>{s.code}<span className="block text-[11px] opacity-60">{s.label}</span></button>)}</div>
   <button onClick={onAdd} className="btn w-full mt-6">Add to cart</button>
   <p className="mt-3 text-sm min-h-[1.25rem]" role="status">{msg}{msg.startsWith('Added')&&<> <Link href="/cart" className="underline underline-offset-4">View cart</Link></>}</p>
   <ul className="mt-8 border-t border-ink/10 text-sm">{p.details.map(d=><li key={d} className="py-3 border-b border-ink/10">{d}</li>)}</ul></div></div>}
