import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Nunito } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import { CatalogProvider } from "./context/CatalogContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito-gf",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant-gf",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes-gf",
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
    apple: [{ url: "/favicon-logo.png", type: "image/png" }],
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
                  {children}
                </WishlistProvider>
              </CartProvider>
            </CatalogProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
