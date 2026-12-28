import Image from "next/image";
import Link from "next/link";

import {
  Feather,
  Sparkle,
  BookOpen,
  ArrowUpLeft,
  ArrowDown,
  MapPin,
  CalendarDays,
  Quote,
  Award,
  LibraryBig,
} from "lucide-react";

import { author } from "@/data/author";

import { toUrduNumber } from "@/lib/readerStorage";

import AuthorTimeline from "@/components/author/AuthorTimeline";
import AuthorBooks from "@/components/author/AuthorBooks";

import "@/styles/author-biography.css";

// ========================================
// PAGE METADATA
// ========================================

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const metadata = {
  title: `مصنفہ کا تعارف — ${author.name}`,

  description:
    `فرضی مصنفہ ${author.name} کی زندگی، ادبی سفر، شاعری، نثری تصانیف اور ادبی خدمات کا تعارف۔`,

  keywords: [
    author.name,
    "مصنفہ کا تعارف",
    "سوانح حیات",
    "ادبی سفر",
    "اردو ادب",
    "اردو شاعری",
    "اردو نثر",
    "ورق",
  ],

  alternates: {
    canonical: new URL("/about", siteUrl).href,
  },

  openGraph: {
    title: `${author.name} — مصنفہ کا تعارف | ورق`,

    description:
      `فرضی مصنفہ ${author.name} کی زندگی، تخلیقی سفر اور ادبی تصانیف کا تعارف۔`,

    url: new URL("/about", siteUrl).href,

    siteName: "ورق",
    locale: "ur_PK",
    type: "website",

    images: [
      {
        url: new URL(
          "/images/author/mehr-ara-sahar.jpg",
          siteUrl
        ).href,
        alt: author.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: `${author.name} | ورق`,

    description:
      "ایک فرضی اردو شاعرہ اور نثر نگار کے ادبی سفر کا تعارف۔",

    images: [
      new URL(
        "/images/author/mehr-ara-sahar.jpg",
        siteUrl
      ).href,
    ],
  },
};

// ========================================
// DECORATIVE DIVIDER
// ========================================

function BiographyDivider() {
  return (
    <div
      className="biography-section-divider"
      aria-hidden="true"
    >
      <span />

      <Sparkle
        size={18}
        strokeWidth={1.3}
      />

      <span />
    </div>
  );
}

// ========================================
// AUTHOR BIOGRAPHY PAGE
// ========================================

export default function AboutPage() {
  return (
    <main className="biography-page">

      {/* ==================================
          01 — AUTHOR HERO
      ================================== */}

      <section
        className="biography-hero"
        aria-labelledby="biography-heading"
      >

        {/* Decorative background */}

        <div
          className="biography-watermark"
          aria-hidden="true"
        >
          ورق
        </div>

        <div
          className="biography-background-rings"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>

        <div className="biography-container">
          <div className="biography-hero-grid">

            {/* Author introduction */}

            <div className="biography-hero-content">

              <div className="biography-eyebrow">
                <span
                  className="biography-eyebrow-line"
                  aria-hidden="true"
                />

                <Feather
                  size={19}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />

                <span>
                  {author.subtitle}
                </span>
              </div>

              <h1 id="biography-heading">
                {author.name}
              </h1>

              <p className="biography-profession">
                {author.title}
              </p>

              {/* Personal information */}

              <div className="biography-personal-info">

                <div className="biography-personal-item">
                  <CalendarDays
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>
                    {toUrduNumber(author.birthYear)}
                    {"ء — "}
                    {toUrduNumber(author.deathYear)}
                    ء
                  </span>
                </div>

                <span
                  className="biography-info-separator"
                  aria-hidden="true"
                />

                <div className="biography-personal-item">
                  <MapPin
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>
                    {author.birthplace}
                  </span>
                </div>
              </div>

              {/* Introduction */}

              <p className="biography-introduction">
                {author.introduction}
              </p>

              <p className="biography-short-description">
                {author.shortBiography}
              </p>

              {/* Author statistics */}

              <div
                className="biography-statistics"
                aria-label="ادبی اعداد و شمار"
              >
                {author.statistics.map((stat) => (
                  <div
                    key={stat.id}
                    className="biography-stat"
                  >
                    <span className="biography-stat-value">
                      {toUrduNumber(stat.value)}
                    </span>

                    <span className="biography-stat-label">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hero buttons */}

              <div className="biography-hero-actions">

                <a
                  href="#biography-story"
                  className="biography-primary-btn"
                >
                  مکمل تعارف

                  <ArrowDown
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>

                <Link
                  href="/library"
                  className="biography-secondary-btn"
                >
                  <BookOpen
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  تصانیف دیکھیں

                  <ArrowUpLeft
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Author portrait */}

            <div className="biography-portrait-area">

              <div className="biography-portrait-wrapper">

                <div
                  className="biography-portrait-frame"
                  aria-hidden="true"
                />

                <div
                  className="biography-portrait-frame-secondary"
                  aria-hidden="true"
                />

                <div
                  className="biography-portrait-sparkle"
                  aria-hidden="true"
                >
                  <Sparkle
                    size={32}
                    strokeWidth={1.2}
                  />
                </div>

                <div className="biography-portrait-image">
                  <Image
                    src={author.portrait}
                    alt={`${author.name} کا عکس`}
                    width={640}
                    height={800}
                    sizes="(max-width: 600px) 80vw, (max-width: 1024px) 45vw, 480px"
                    preload
                  />
                </div>

                {/* Decorative signature card */}

                <div
                  className="biography-signature-card"
                  aria-hidden="true"
                >
                  <Feather
                    size={32}
                    strokeWidth={1.2}
                  />

                  <div>
                    <span className="biography-signature-name">
                      {author.name}
                    </span>

                    <span className="biography-signature-title">
                      {author.title}
                    </span>
                  </div>
                </div>

                {/* Vertical years */}

                <div
                  className="biography-portrait-years"
                  aria-hidden="true"
                >
                  <span>
                    {toUrduNumber(author.birthYear)}
                  </span>

                  <span className="biography-portrait-year-line" />

                  <span>
                    {toUrduNumber(author.deathYear)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero bottom divider */}

          <BiographyDivider />
        </div>
      </section>

      {/* ==================================
          02 — DETAILED BIOGRAPHY
      ================================== */}

      <section
        id="biography-story"
        className="biography-story-section"
        aria-labelledby="biography-story-heading"
      >
        <div className="biography-container">

          <div className="biography-story-grid">

            {/* Story introduction */}

            <div className="biography-story-heading">

              <div className="biography-eyebrow">
                <span
                  className="biography-eyebrow-line"
                  aria-hidden="true"
                />

                <BookOpen
                  size={19}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />

                <span>
                  سوانح حیات
                </span>
              </div>

              <h2 id="biography-story-heading">
                {author.heading}
              </h2>

              <div
                className="biography-story-ornament"
                aria-hidden="true"
              >
                <span />

                <Feather
                  size={36}
                  strokeWidth={1.1}
                />

                <span />
              </div>
            </div>

            {/* Biography chapters */}

            <div className="biography-story-content">
              {author.biography.map(
                (section, index) => (
                  <article
                    key={section.id}
                    className="biography-story-item"
                  >

                    <div className="biography-story-item-header">

                      <span
                        className="biography-story-number"
                        aria-hidden="true"
                      >
                        {toUrduNumber(
                          String(index + 1).padStart(
                            2,
                            "0"
                          )
                        )}
                      </span>

                      <span
                        className="biography-story-line"
                        aria-hidden="true"
                      />

                      <h3>
                        {section.heading}
                      </h3>
                    </div>

                    <p>
                      {section.content}
                    </p>
                  </article>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          03 — FEATURED QUOTATION
      ================================== */}

      <section
        className="biography-quote-section"
        aria-label="مصنفہ کا اقتباس"
      >

        <div
          className="biography-quote-watermark"
          aria-hidden="true"
        >
          لفظ
        </div>

        <div
          className="biography-quote-rings"
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>

        <div className="biography-container">

          <figure className="biography-quote-content">

            <Quote
              size={58}
              strokeWidth={1.1}
              className="biography-quote-icon"
              aria-hidden="true"
            />

            <blockquote>
              {author.quote}
            </blockquote>

            <div
              className="biography-quote-divider"
              aria-hidden="true"
            >
              <span />

              <Sparkle
                size={18}
                strokeWidth={1.3}
              />

              <span />
            </div>

            <figcaption>
              {author.name}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ==================================
          04 — INTERACTIVE TIMELINE
      ================================== */}

      <AuthorTimeline />

      {/* ==================================
          05 — LITERARY ACHIEVEMENTS
      ================================== */}

      <section
        className="biography-achievements-section"
        aria-labelledby="biography-achievements-heading"
      >
        <div className="biography-container">

          <div className="biography-section-header">

            <div className="biography-eyebrow">
              <span
                className="biography-eyebrow-line"
                aria-hidden="true"
              />

              <Award
                size={20}
                strokeWidth={1.4}
                aria-hidden="true"
              />

              <span>
                تخلیقی کاوشیں
              </span>
            </div>

            <h2 id="biography-achievements-heading">
              ادبی خدمات
            </h2>

            <p className="biography-section-description">
              اردو ادب سے وابستگی، تخلیقی اظہار
              اور لفظوں کے ذریعے انسانی احساسات
              کو محفوظ رکھنے کا سفر۔
            </p>

            <BiographyDivider />
          </div>

          {/* Achievement cards */}

          <div className="biography-achievements-grid">

            {author.achievements.map(
              (achievement, index) => (
                <article
                  key={achievement.id}
                  className="biography-achievement-card"
                >

                  <span
                    className="biography-achievement-number"
                    aria-hidden="true"
                  >
                    {toUrduNumber(
                      String(index + 1).padStart(
                        2,
                        "0"
                      )
                    )}
                  </span>

                  <div
                    className="biography-achievement-icon"
                    aria-hidden="true"
                  >
                    {index % 3 === 0 ? (
                      <BookOpen
                        size={32}
                        strokeWidth={1.3}
                      />
                    ) : index % 3 === 1 ? (
                      <Feather
                        size={32}
                        strokeWidth={1.3}
                      />
                    ) : (
                      <Award
                        size={32}
                        strokeWidth={1.3}
                      />
                    )}
                  </div>

                  <h3>
                    {achievement.title}
                  </h3>

                  <p>
                    {achievement.description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* ==================================
          06 — PUBLISHED BOOKS
      ================================== */}

      <AuthorBooks />

      {/* ==================================
          07 — LITERARY LEGACY
      ================================== */}

      <section
        className="biography-legacy-section"
        aria-labelledby="biography-legacy-heading"
      >
        <div className="biography-container">

          <div className="biography-legacy-content">

            <div
              className="biography-legacy-ornament"
              aria-hidden="true"
            >
              <span />

              <Feather
                size={38}
                strokeWidth={1.2}
              />

              <span />
            </div>

            <div className="biography-eyebrow">
              <Sparkle
                size={16}
                strokeWidth={1.3}
                aria-hidden="true"
              />

              <span>
                ادبی ورثہ
              </span>

              <Sparkle
                size={16}
                strokeWidth={1.3}
                aria-hidden="true"
              />
            </div>

            <h2 id="biography-legacy-heading">
              {author.legacyTitle}
            </h2>

            <p>
              {author.legacyMessage}
            </p>

            <div className="biography-legacy-actions">

              <Link
                href="/library"
                className="biography-primary-btn"
              >
                <LibraryBig
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                کتب خانہ دیکھیں

                <ArrowUpLeft
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/poetry"
                className="biography-secondary-btn"
              >
                <Feather
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                شاعری پڑھیں

                <ArrowUpLeft
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <BiographyDivider />

            {/* Fictional author notice */}

            {author.isFictional && (
              <p className="biography-demo-notice">
                {author.demoNotice}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}