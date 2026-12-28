import {
  Bookmark,
  Sparkle,
} from "lucide-react";

import BookmarksDashboard from "@/components/bookmarks/BookmarksDashboard";

import "@/styles/bookmarks.css";

export const metadata = {
  title: "محفوظ صفحات",

  description:
    "اپنی پسندیدہ کتابیں، منتخب شاعری، مطالعے کی تاریخ اور ادھورا مطالعہ ایک ہی جگہ ملاحظہ کریں۔",

  robots: {
    index: false,
    follow: true,
  },
};

export default function BookmarksPage() {
  return (
    <main className="bookmarks-page">

      {/* Decorative background */}

      <div
        className="bookmarks-watermark"
        aria-hidden="true"
      >
        ورق
      </div>

      <div
        className="bookmarks-background-rings"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </div>

      <div className="bookmarks-container">

        {/* Hero section */}

        <section
          className="bookmarks-hero"
          aria-labelledby="bookmarks-heading"
        >
          <div className="bookmarks-hero-content">

            <div className="bookmarks-eyebrow">
              <span
                className="bookmarks-eyebrow-line"
                aria-hidden="true"
              />

              <Bookmark
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>
                میری ذاتی لائبریری
              </span>

              <span
                className="bookmarks-eyebrow-line"
                aria-hidden="true"
              />
            </div>

            <h1 id="bookmarks-heading">
              محفوظ صفحات
            </h1>

            <p className="bookmarks-description">
              وہ کتابیں جو دل کو چھو گئیں، وہ اشعار
              جو یاد رہ گئے، اور وہ سفرِ مطالعہ جو
              ابھی جاری ہے۔
            </p>

            <div
              className="bookmarks-hero-divider"
              aria-hidden="true"
            >
              <span />

              <Sparkle
                size={20}
                strokeWidth={1.3}
              />

              <span />
            </div>
          </div>
        </section>

        {/* Interactive dashboard */}

        <BookmarksDashboard />

        {/* Local storage information */}

        <div className="bookmarks-storage-note">
          <Bookmark
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <p>
            آپ کی محفوظ کتابیں، شاعری اور مطالعے کی
            تفصیلات اسی براؤزر میں محفوظ رہتی ہیں۔
            براؤزر کا ڈیٹا صاف کرنے سے یہ معلومات
            حذف ہو سکتی ہیں۔
          </p>
        </div>

      </div>
    </main>
  );
}