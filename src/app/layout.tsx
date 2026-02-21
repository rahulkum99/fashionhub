import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionhub.example.com'),
  title: {
    default: "FashionHub - Women's & Girls' Clothing Store",
    template: "%s | FashionHub",
  },
  description: "Discover trendy women's and girls' clothing. From elegant sarees to stylish western wear, find your perfect style with our curated collection.",
  keywords: "women's clothing, girls clothing, sarees, kurtis, dresses, ethnic wear, western wear, fashion, online shopping",
  authors: [{ name: "FashionHub" }],
  openGraph: {
    title: "FashionHub - Women's & Girls' Clothing Store",
    description: "Discover trendy women's and girls' clothing. From elegant sarees to stylish western wear, find your perfect style.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e91e63",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartProvider>
          <WishlistProvider>
            <Header />
            {children}
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
