import {
  Feather,
  Sparkle,
} from "lucide-react";

import PoetryArchive from "@/components/poetry/PoetryArchive";

import { poetry } from "@/data/poetry";

import { toUrduNumber } from "@/lib/readerStorage";

import "@/styles/poetry-archive.css";

// ========================================
// PAGE METADATA
// ========================================

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const metadata = {
  title: "شاعری",

  description:
    "مہر آرا سحر کی منتخب اردو غزلوں اور نظموں کا ادبی مجموعہ۔ محبت، یادوں، خوابوں اور زندگی کے احساسات کو لفظوں میں دریافت کریں۔",

  keywords: [
    "اردو شاعری",
    "اردو غزل",
    "اردو نظمیں",
    "منتخب کلام",
    "محبت کی شاعری",
    "ادبی تخلیقات",
    "مہر آرا سحر",
    "ورق",
  ],

  alternates: {
    canonical: new URL("/poetry", siteUrl).href,
  },

  openGraph: {
    title: "شاعری | ورق",

    description:
      "محبت، یادوں اور زندگی کے احساسات سے بھرپور منتخب غزلیں اور نظمیں۔",

    url: new URL("/poetry", siteUrl).href,

    siteName: "ورق",
    locale: "ur_PK",
    type: "website",

    images: [
      {
        url: new URL(
          "/images/hero-library.jpg",
          siteUrl
        ).href,
        alt: "ورق — اردو شاعری اور منتخب کلام",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "شاعری | ورق",

    description:
      "منتخب اردو غزلوں اور نظموں کا خوبصورت ادبی مجموعہ۔",

    images: [
      new URL("/images/hero-library.jpg", siteUrl).href,
    ],
  },
};

// ========================================
// POETRY STATISTICS
// ========================================

const ghazals = poetry.filter(
  (poem) => poem.category === "غزل"
);

const nazms = poetry.filter(
  (poem) => poem.category === "نظم"
);

const statistics = [
  {
    id: "total",
    value: poetry.length,
    label: "ادبی تخلیقات",
  },
  {
    id: "ghazals",
    value: ghazals.length,
    label: "غزلیں",
  },
  {
    id: "nazms",
    value: nazms.length,
    label: "نظمیں",
  },
];

// ========================================
// POETRY PAGE
// ========================================

export default function PoetryPage() {
  return (
    <main className="poetry-archive-page">

      {/* Decorative watermark */}

      <div
        className="archive-watermark"
        aria-hidden="true"
      >
        ورق
      </div>

      {/* Background rings */}

      <div
        className="archive-background-rings"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      <div className="archive-container">

        {/* ====================================
            HERO SECTION
        ==================================== */}

        <section
          className="archive-hero"
          aria-labelledby="archive-heading"
        >
          <div className="archive-hero-content">

            {/* Eyebrow */}

            <div className="archive-eyebrow">
              <span
                className="archive-eyebrow-line"
                aria-hidden="true"
              />

              <Feather
                size={19}
                strokeWidth={1.4}
                aria-hidden="true"
              />

              <span>
                لفظوں کی خوشبو
              </span>
            </div>

            {/* Main title */}

            <h1 id="archive-heading">
              شاعری
            </h1>

            {/* Introduction */}

            <p className="archive-description">
              کبھی دل کی خاموشی، کبھی یادوں کی آہٹ،
              کبھی خوابوں کی روشنی۔ مہر آرا سحر کی
              غزلوں اور نظموں میں احساس کی دنیا
              دریافت کریں۔
            </p>
          </div>

          {/* ==================================
              POETRY STATISTICS
          ================================== */}

          <div
            className="archive-statistics"
            aria-label="شاعری کے اعداد و شمار"
          >
            {statistics.map((stat) => (
              <div
                key={stat.id}
                className="archive-stat"
              >
                <span className="archive-stat-value">
                  {toUrduNumber(
                    String(stat.value).padStart(
                      2,
                      "0"
                    )
                  )}
                </span>

                <span className="archive-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Decorative divider */}

        <div
          className="archive-hero-divider"
          aria-hidden="true"
        >
          <span />

          <Sparkle
            size={19}
            strokeWidth={1.4}
          />

          <span />
        </div>

        {/* ====================================
            INTERACTIVE POETRY ARCHIVE
        ==================================== */}

        <PoetryArchive />

        {/* ====================================
            CLOSING LITERARY QUOTE
        ==================================== */}

        <section
          className="archive-closing"
          aria-label="اختتامی اقتباس"
        >
          <div
            className="archive-closing-ornament"
            aria-hidden="true"
          >
            <span />

            <Feather
              size={26}
              strokeWidth={1.2}
            />

            <span />
          </div>

          <blockquote>
            میں لفظ نہیں لکھتی، میں ان لمحوں کو
            محفوظ کرتی ہوں جو وقت کے ساتھ کہیں
            کھو جاتے ہیں۔
          </blockquote>

          <p>
            مہر آرا سحر
          </p>
        </section>

      </div>
    </main>
  );
}