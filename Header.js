'use client';
import Link from 'next/link';import {useState} from 'react';import {useCart} from './CartContext';
const NAV=[['Shop','/shop'],['Size guide','/size-guide'],['About','/about'],['Contact','/contact']];
export default function Header(){
 const [open,setOpen]=useState(false);const {count}=useCart();
 return <header className="sticky top-0 z-40 bg-bone/90 backdrop-blur border-b border-ink/10">
  <div className="mx-auto max-w-7xl px-5 md:px-10 h-16 flex items-center justify-between">
   <Link href="/" aria-label="KUMO home" onClick={()=>setOpen(false)}><img src="/brand/logo.png" alt="KUMO" className="h-7 w-auto"/></Link>
   <nav className="hidden md:flex gap-10 text-sm">{NAV.map(([t,h])=><Link key={h} href={h} className="hover:text-stone transition-colors">{t}</Link>)}</nav>
   <div className="flex items-center gap-5 text-sm">
    <Link href="/cart" className="hover:text-stone">Cart ({count})</Link>
    <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><span className="block w-6 h-px bg-ink mb-1.5"/><span className="block w-6 h-px bg-ink"/></button>
   </div></div>
  {open&&<nav className="md:hidden bg-bone border-t border-ink/10 px-5 py-6 flex flex-col gap-5 text-lg">{NAV.map(([t,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}</nav>}
 </header>;
}
