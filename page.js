import Link from 'next/link';import ProductCard from '@/components/ProductCard';import Story from '@/components/Story';import {products,CONTACT} from '@/lib/products';
export default function Home(){return <>
 <section className="grid md:grid-cols-2 min-h-[calc(100vh-4rem)]">
  <div className="flex flex-col justify-center px-5 md:px-16 py-16 order-2 md:order-1">
   <p className="rise text-sm text-stone">Summer / First Merchandise Collection</p>
   <h1 className="rise d1 mt-5 text-6xl md:text-8xl font-light leading-[0.95] tracking-tight">Less noise.<br/>More identity.</h1>
   <p className="rise d2 mt-8 max-w-sm text-ink/70">Premium streetwear from Pakistan. Three hoodies, one signature mark, and a brand that is only getting started.</p>
   <div className="rise d2 mt-10 flex gap-4 flex-wrap"><Link href="/shop" className="btn">Shop now</Link><Link href="/about" className="btn btn-o">About KUMO</Link></div></div>
  <div className="order-1 md:order-2 h-[70vh] md:h-auto"><img src="/brand/hero.jpg" alt="Two models wearing the KUMO maroon hoodie" className="h-full w-full object-cover object-top"/></div></section>
 <section className="mx-auto max-w-7xl px-5 md:px-10 pt-28"><div className="flex justify-between items-end mb-10"><h2 className="text-3xl md:text-5xl font-light">The first collection</h2><Link href="/shop" className="text-sm underline underline-offset-4">Shop all</Link></div>
  <div className="grid gap-8 md:grid-cols-3">{products.map(p=><ProductCard key={p.slug} p={p}/>)}</div></section>
 <div className="mt-28"><Story/></div>
 <section className="mx-auto max-w-7xl px-5 md:px-10 pt-28"><div className="flex justify-between items-end mb-10"><h2 className="text-3xl md:text-5xl font-light">On Instagram</h2><a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="text-sm underline underline-offset-4">{CONTACT.handle}</a></div>
  <div className="grid grid-cols-3 gap-2 md:gap-4">{['/products/kumo-001-3.jpg','/products/kumo-002-2.jpg','/products/kumo-003-1.jpg'].map(s=><a key={s} href={CONTACT.instagram} target="_blank" rel="noreferrer" className="aspect-[3/4] overflow-hidden block"><img src={s} alt="KUMO on Instagram" className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"/></a>)}</div></section>
</>}
