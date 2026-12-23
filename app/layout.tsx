import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import { CatalogProvider } from "./context/CatalogContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderPanelProvider } from "./context/OrderPanelContext";

const nunito = localFont({
  src: [
    { path: "./fonts/nunito-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/nunito-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/nunito-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/nunito-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-nunito-gf",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cormorant-gf",
  display: "swap",
});

const script = localFont({
  src: [{ path: "./fonts/great-vibes-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-great-vibes-gf",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Taste of Lahore Masala — Formules, currys et biryani",
  description: "Commandez les formules, plats poulet, biryani, plats végétariens et entrées de Taste of Lahore Masala.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-logo.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "Taste of Lahore Masala",
    description: "Cuisine pakistanaise et indienne.",
    images: [{ url: "/logo-mark.png", alt: "Taste of Lahore Masala" }],
  },
  other: { google: "notranslate" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" translate="no" className="notranslate" suppressHydrationWarning>
      <body className={`${nunito.variable} ${cormorant.variable} ${script.variable} notranslate antialiased`} translate="no" suppressHydrationWarning>
        <LanguageProvider>
          <AuthProvider>
            <CatalogProvider>
              <CartProvider>
                <WishlistProvider>
                  <OrderPanelProvider>
                    {children}
                  </OrderPanelProvider>
                </WishlistProvider>
              </CartProvider>
            </CatalogProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
