import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CartProvider } from "@/components/providers/cart-provider";
import { PageTransition } from "@/components/ui/page-transition";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"]
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurelle-storefront.vercel.app"),
  title: {
    default: "Aurelle | Luxury Women's Fashion",
    template: "%s | Aurelle"
  },
  description:
    "A modern luxury women's fashion storefront built in Next.js with a clean editorial experience and a Shopify-ready catalog structure."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
