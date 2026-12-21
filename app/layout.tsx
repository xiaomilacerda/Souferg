import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ferg-sans",
});
const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ferg-editorial",
});
import { CartProvider } from "@/components/cart";
import { SiteHeader, SiteFooter } from "@/components/shell";
import { origin, released } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "FERG | Movimento com consciência",
  description:
    "Conheça a coleção de moda feminina FERG. Tops, leggings, shorts e acessórios para acompanhar seu movimento.",
  alternates: { canonical: "/" },
  robots: { index: released, follow: released },
  openGraph: {
    title: "FERG | Movimento com consciência",
    images: ["/images/brand/ferg-campanha-hero.webp"],
    locale: "pt_BR",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={sans.variable + " " + editorial.variable}>
        <CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
