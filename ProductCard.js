import Link from 'next/link';import {price,SIZES} from '@/lib/products';
export default function ProductCard({p,detail}){return <Link href={`/product/${p.slug}`} className="group block">
 <div className="aspect-[4/5] overflow-hidden bg-beige/30"><img src={p.images[0]} alt={`KUMO ${p.name} in ${p.colour}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"/></div>
 <div className="mt-4 flex justify-between gap-4"><div><p className="text-base">{p.name}</p><p className="text-sm text-stone">{p.colour} · {p.sku}</p></div><p className="text-base whitespace-nowrap">{price(p.price)}</p></div>
 {detail&&<><p className="mt-3 text-sm text-ink/70 max-w-md">{p.desc}</p><p className="mt-2 text-sm text-stone">Sizes: {SIZES.map(s=>s.code).join(' / ')}</p></>}
</Link>}
