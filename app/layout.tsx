import type {Metadata} from "next";
import {DM_Sans,Cormorant_Garamond} from "next/font/google";
import "./globals.css";
const sans=DM_Sans({subsets:["latin"],display:"swap",variable:"--font-ferg-sans"});
const editorial=Cormorant_Garamond({subsets:["latin"],weight:["400","500"],display:"swap",variable:"--font-ferg-editorial"});
export const metadata:Metadata={title:"FERG | Movimento com consciência",description:"FERG. Moda feminina para acompanhar seu tempo. Descubra nossa coleção.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body className={`${sans.variable} ${editorial.variable}`}>{children}</body></html>}
