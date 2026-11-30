import Link from 'next/link';import {CONTACT} from '@/lib/products';
export default function Footer(){return <footer className="bg-ink text-bone mt-32">
 <div className="mx-auto max-w-7xl px-5 md:px-10 py-16 grid gap-12 md:grid-cols-3">
  <div><p className="text-2xl tracking-[0.35em]">KUMO</p><p className="mt-4 text-sm text-bone/60 max-w-xs">Less noise. More identity. Everyday essentials, reimagined.</p></div>
  <div className="text-sm space-y-3"><Link className="block hover:text-beige" href="/shop">Shop all</Link><Link className="block hover:text-beige" href="/size-guide">Size guide</Link><Link className="block hover:text-beige" href="/about">About KUMO</Link><Link className="block hover:text-beige" href="/cart">Cart</Link></div>
  <div className="text-sm space-y-3"><a className="block hover:text-beige" href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram {CONTACT.handle}</a><a className="block hover:text-beige" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">WhatsApp {CONTACT.phone}</a><p className="text-bone/50 pt-4">Demonstration storefront. Checkout is a demo; no payments are taken.</p></div>
 </div><p className="border-t border-bone/10 text-center text-xs text-bone/40 py-6">© 2026 KUMO</p></footer>}
