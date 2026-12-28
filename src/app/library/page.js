import LibraryCollection from "@/components/library/LibraryCollection";
import { books } from "@/data/books";
import "@/styles/library.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const metadata = {
  title: "کتب خانہ",

  description:
    "مہر آرا سحر کی تمام کتابوں، غزلوں، نظموں اور نثری تحریروں کا ڈیجیٹل مجموعہ۔ اپنی پسندیدہ اردو کتاب آن لائن پڑھیں۔",

  keywords: [
    "اردو کتابیں",
    "کتب خانہ",
    "آن لائن مطالعہ",
    "اردو ادب",
    "اردو شاعری",
    "اردو نثر",
    "مہر آرا سحر",
    "ورق",
  ],

  alternates: {
    canonical: new URL("/library", siteUrl).href,
  },

  openGraph: {
    title: "کتب خانہ | ورق",

    description:
      "اردو کتابوں، غزلوں، نظموں اور نثری تحریروں کا ڈیجیٹل مجموعہ۔",

    url: new URL("/library", siteUrl).href,

    siteName: "ورق",
    locale: "ur_PK",
    type: "website",

    images: [
      {
        url: new URL(
          "/images/hero-library.jpg",
          siteUrl
        ).href,
        alt: "ورق — اردو ڈیجیٹل کتب خانہ",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "کتب خانہ | ورق",

    description:
      "اپنی پسندیدہ اردو کتابیں آن لائن پڑھیں۔",

    images: [
      new URL("/images/hero-library.jpg", siteUrl).href,
    ],
  },
};

function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}

export default function LibraryPage() {
  const categoryCount = new Set(
    books.map((book) => book.category)
  ).size;

  return (
    <main className="library-page">
      {/* Library Hero */}

      <section
        className="library-hero"
        aria-labelledby="library-heading"
      >
        <div
          className="library-hero-watermark"
          aria-hidden="true"
        >
          ورق
        </div>

        <div
          className="library-hero-decoration"
          aria-hidden="true"
        />

        <div className="library-container">
          <div className="library-hero-content">
            <div className="library-hero-intro">
              <div className="library-eyebrow">
                <span className="library-gold-line" />

                <span aria-hidden="true">✧</span>

                <span>ادبی خزانہ</span>
              </div>

              <h1 id="library-heading">
                کتب خانہ
              </h1>

              <p>
                ہر کتاب ایک نئی دنیا، ہر لفظ ایک نیا احساس۔
                اپنی پسندیدہ کتاب منتخب کریں اور مطالعے کے
                ایک خوبصورت سفر کا آغاز کریں۔
              </p>
            </div>

            <div className="library-hero-stats">
              <div className="library-stat">
                <span className="library-stat-number">
                  {toUrduNumber(
                    String(books.length).padStart(2, "0")
                  )}
                </span>

                <span className="library-stat-label">
                  کتابیں
                </span>
              </div>

              <div className="library-stat-divider" />

              <div className="library-stat">
                <span className="library-stat-number">
                  {toUrduNumber(
                    String(categoryCount).padStart(2, "0")
                  )}
                </span>

                <span className="library-stat-label">
                  ادبی اصناف
                </span>
              </div>
            </div>
          </div>

          <div className="library-hero-divider">
            <span />
            <span aria-hidden="true">◆</span>
            <span />
          </div>
        </div>
      </section>

      {/* Interactive Book Collection */}

      <LibraryCollection />
    </main>
  );
}