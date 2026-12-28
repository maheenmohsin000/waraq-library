import {
  Noto_Nastaliq_Urdu,
  Cormorant_Garamond,
} from "next/font/google";

import SmoothScroll from "@/components/animations/SmoothScroll";
import ScrollProgress from "@/components/animations/ScrollProgress";
import CustomCursor from "@/components/animations/DesktopCursor";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import "./globals.css";
import "@/styles/navbar.css";
import "@/styles/footer.css";

// Urdu Font

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "variable",
  variable: "--font-nastaliq",
  display: "swap",
  preload: true,
});

// English Font

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

// Website Information

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL;

const siteTitle = "ورق — اردو ڈیجیٹل کتب خانہ";

const siteDescription =
  "ورق پر اردو کتابیں، غزلیں، نظمیں اور نثری تحریریں پڑھیں۔ اپنی پسندیدہ تخلیقات محفوظ کریں اور اردو ادب کی خوبصورت دنیا دریافت کریں۔";

// Global SEO Metadata

export const metadata = {
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
  }),

  title: {
    default: siteTitle,
    template: "%s | ورق",
  },

  description: siteDescription,

  applicationName: "ورق",

  keywords: [
    "ورق",
    "اردو ادب",
    "اردو شاعری",
    "اردو کتابیں",
    "غزل",
    "نظم",
    "نثر",
    "اردو کتب خانہ",
    "ڈیجیٹل کتب خانہ",
    "مہر آرا سحر",
    "Urdu Literature",
    "Urdu Poetry",
    "Urdu Books",
    "Urdu Digital Library",
    "Waraq",
    "Urdu Ghazal",
    "Urdu Nazam",
  ],

  publisher: "ورق",

  category: "Literature",

  // Search Engine Settings

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Open Graph

  openGraph: {
    title: siteTitle,

    description: siteDescription,

    locale: "ur_PK",

    type: "website",

    siteName: "ورق",

    ...(siteUrl && {
      images: [
        {
          url: "/images/hero-library.jpg",
          alt: "ورق — اردو ڈیجیٹل کتب خانہ",
        },
      ],
    }),
  },

  // Twitter / X

  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description: siteDescription,

    ...(siteUrl && {
      images: ["/images/hero-library.jpg"],
    }),
  },

  // Browser Settings

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// Viewport Settings

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#641F32",
};

// Root Layout

export default function RootLayout({ children }) {
  return (
    <html
      lang="ur"
      dir="rtl"
      className={`${nastaliq.variable} ${cormorant.variable}`}
    >
      <body className={nastaliq.className}>
        <SmoothScroll>
          <CustomCursor />

          <ScrollProgress />

          <Navbar />

          {children}

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}