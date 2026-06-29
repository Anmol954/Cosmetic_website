import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUXÉ — Premium Makeup & Beauty | Elevate Your Beauty",
  description:
    "Discover LUXÉ — a premium luxury beauty brand offering world-class makeup crafted to make every look unforgettable. Shop lipsticks, foundations, blush, highlighters and more.",
  keywords: [
    "luxury makeup",
    "premium beauty",
    "lipsticks",
    "foundations",
    "beauty brand India",
    "cruelty free makeup",
    "luxury cosmetics",
  ],
  authors: [{ name: "LUXÉ Beauty" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "LUXÉ — Premium Makeup & Beauty",
    description: "Premium makeup crafted to make every look unforgettable.",
    siteName: "LUXÉ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXÉ — Premium Makeup & Beauty",
    description: "Premium makeup crafted to make every look unforgettable.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} antialiased bg-background text-foreground font-poppins`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
