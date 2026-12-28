import HeroSection from "@/components/sections/HeroSection";
import BookshelfSection from "@/components/sections/BookshelfSection";
import PoetrySection from "@/components/sections/PoetrySection";
import AuthorSection from "@/components/sections/AuthorSection";

import "@/styles/hero.css";
import "@/styles/bookshelf.css";
import "@/styles/poetry.css";
import "@/styles/author.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const metadata = {
  alternates: {
    canonical: new URL("/", siteUrl).href,
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ورق",
  alternateName: "Waraq",
  url: new URL("/", siteUrl).href,
  inLanguage: "ur-PK",

  description:
    "اردو ادب، شاعری، غزلوں، نظموں اور نثر کا ایک منفرد ڈیجیٹل کتب خانہ۔",
};

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <HeroSection />

      <BookshelfSection />

      <PoetrySection />

      <AuthorSection />
    </main>
  );
}