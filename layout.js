import './globals.css';import {CartProvider} from '@/components/CartContext';import Header from '@/components/Header';import Footer from '@/components/Footer';
export const metadata={title:'KUMO — Premium Streetwear',description:'KUMO is a premium minimalist streetwear brand from Pakistan. Less noise. More identity.'};
export default function RootLayout({children}){return <html lang="en"><body className="bg-bone text-ink font-sans"><CartProvider><Header/><main>{children}</main><Footer/></CartProvider></body></html>}
