import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"FERG | Movimento com consciência",description:"FERG. Movimento com consciência. Moda para acompanhar o seu tempo.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="pt-BR"><body>{children}</body></html>}
