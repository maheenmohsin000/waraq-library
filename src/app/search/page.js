import { Suspense } from "react";
import { Search, Sparkle } from "lucide-react";

import AdvancedSearch from "@/components/search/AdvancedSearch";

import "@/styles/search.css";

// ========================================
// PAGE METADATA
// ========================================

export const metadata = {
  title: "تلاش",

  description:
    "ورق ڈیجیٹل کتب خانے میں اپنی پسندیدہ کتابیں، غزلیں، نظمیں اور ادبی تحریریں تلاش کریں۔",

  keywords: [
    "اردو تلاش",
    "اردو کتابیں",
    "اردو شاعری",
    "غزل",
    "نظم",
    "مہر آرا سحر",
    "ورق",
  ],

  robots: {
    index: false,
    follow: true,
  },
};

// ========================================
// SEARCH LOADING
// ========================================

function SearchLoading() {
  return (
    <div
      className="search-page-loading"
      role="status"
    >
      <Search
        size={38}
        strokeWidth={1.3}
        aria-hidden="true"
      />

      <p>تلاش جاری ہے۔۔۔</p>
    </div>
  );
}

// ========================================
// DYNAMIC SEARCH CONTENT
// ========================================

async function SearchContent({ searchParams }) {
  const params = await searchParams;

  const initialQuery =
    typeof params?.q === "string"
      ? params.q.trim().slice(0, 150)
      : "";

  return (
    <AdvancedSearch
      key={initialQuery}
      initialQuery={initialQuery}
    />
  );
}

// ========================================
// MAIN SEARCH PAGE
// ========================================

export default function SearchPage({
  searchParams,
}) {
  return (
    <main
      className="search-page"
      dir="rtl"
    >
      {/* Decorative watermark */}

      <div
        className="search-page-watermark"
        aria-hidden="true"
      >
        ورق
      </div>

      {/* Decorative circles */}

      <div
        className="search-page-decoration"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      <div className="search-page-container">
        {/* Search introduction */}

        <header className="search-page-header">
          <div className="search-page-eyebrow">
            <span className="search-gold-line" />

            <Sparkle
              size={17}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <span>لفظوں کی جستجو</span>

            <Sparkle
              size={17}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <span className="search-gold-line" />
          </div>

          <h1 className="search-page-title">
            تلاش
          </h1>

          <p className="search-page-description">
            کبھی ایک لفظ، کبھی ایک شعر،
            کبھی پوری کہانی۔
            اپنی پسندیدہ تحریر تلاش کریں۔
          </p>

          <div
            className="search-page-ornament"
            aria-hidden="true"
          >
            <span />

            <span>◆</span>

            <span />
          </div>
        </header>

        {/* Advanced search interface */}

        <Suspense fallback={<SearchLoading />}>
          <SearchContent
            searchParams={searchParams}
          />
        </Suspense>
      </div>
    </main>
  );
}