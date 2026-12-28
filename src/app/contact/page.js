import Link from "next/link";

import {
  Feather,
  Mail,
  MessageCircle,
  BookOpen,
  ArrowUpLeft,
  Quote,
  Sparkle,
  LibraryBig,
  PenLine,
} from "lucide-react";

import ContactForm from "@/components/contact/ContactForm";

import "@/styles/contact.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const metadata = {
  title: "رابطہ",

  description:
    "ورق کے ساتھ رابطہ کریں۔ اپنی رائے، تجاویز اور اردو ادب سے متعلق سوالات ہمارے ساتھ شیئر کریں۔",

  keywords: [
    "ورق",
    "رابطہ",
    "اردو ادب",
    "ڈیجیٹل کتب خانہ",
    "ادبی تجاویز",
  ],

  alternates: {
    canonical: new URL("/contact", siteUrl).href,
  },

  openGraph: {
    title: "رابطہ | ورق",

    description:
      "اپنی رائے، تجاویز اور سوالات ہمارے ساتھ شیئر کریں۔",

    url: new URL("/contact", siteUrl).href,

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
    title: "رابطہ | ورق",

    description:
      "اپنی رائے، تجاویز اور سوالات ہمارے ساتھ شیئر کریں۔",

    images: [
      new URL("/images/hero-library.jpg", siteUrl).href,
    ],
  },
};

const contactTopics = [
  {
    id: "feedback",
    icon: MessageCircle,
    title: "رائے اور تجاویز",
    description:
      "کتب خانے کو مزید بہتر بنانے کے لیے اپنی قیمتی رائے اور تجاویز سے آگاہ کریں۔",
  },
  {
    id: "books",
    icon: BookOpen,
    title: "کتابوں سے متعلق سوالات",
    description:
      "کسی کتاب، غزل، نظم یا نثری تخلیق کے بارے میں اپنے سوالات لکھیں۔",
  },
  {
    id: "literature",
    icon: PenLine,
    title: "ادبی گفتگو",
    description:
      "اردو ادب، شاعری اور لفظوں کی دنیا سے متعلق اپنے خیالات ہمارے ساتھ بانٹیں۔",
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      {/* Hero Section */}

      <section
        className="contact-hero"
        aria-labelledby="contact-title"
      >
        <div
          className="contact-watermark"
          aria-hidden="true"
        >
          ورق
        </div>

        <div
          className="contact-hero-orbit"
          aria-hidden="true"
        />

        <div className="contact-hero-inner">
          <div className="contact-eyebrow">
            <span />

            <Feather
              size={20}
              strokeWidth={1.4}
            />

            <span>ہم سے رابطہ کریں</span>

            <span />
          </div>

          <h1 id="contact-title">
            رابطہ
          </h1>

          <p>
            کبھی ایک لفظ، کبھی ایک خیال، کبھی ایک سوال۔
            <br />
            آپ کی بات ہمارے لیے اہم ہے۔
          </p>

          <div
            className="contact-divider"
            aria-hidden="true"
          >
            <span />

            <Sparkle
              size={17}
              strokeWidth={1.4}
            />

            <span />
          </div>
        </div>
      </section>

      {/* Main Contact Section */}

      <section
        className="contact-main-section"
        aria-labelledby="contact-info-title"
      >
        <div className="contact-container">
          <div className="contact-grid">
            {/* Information */}

            <div className="contact-information">
              <div className="contact-section-label">
                <span />

                <Mail
                  size={19}
                  strokeWidth={1.4}
                />

                <span>گفتگو کا آغاز</span>
              </div>

              <h2 id="contact-info-title">
                لفظوں سے
                <br />
                رشتہ جوڑیے
              </h2>

              <p className="contact-information-description">
                ورق صرف کتابوں کا مجموعہ نہیں، بلکہ ان لوگوں
                کے لیے ایک مشترکہ جگہ ہے جو اردو ادب سے محبت
                رکھتے ہیں۔ آپ کے خیالات اس ادبی سفر کو مزید
                خوبصورت بنا سکتے ہیں۔
              </p>

              <div className="contact-topics">
                {contactTopics.map((topic) => {
                  const Icon = topic.icon;

                  return (
                    <article
                      key={topic.id}
                      className="contact-topic"
                    >
                      <div className="contact-topic-icon">
                        <Icon
                          size={23}
                          strokeWidth={1.4}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="contact-topic-content">
                        <h3>{topic.title}</h3>

                        <p>{topic.description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="contact-information-note">
                <Feather
                  size={21}
                  strokeWidth={1.3}
                  aria-hidden="true"
                />

                <p>
                  ہر اچھی گفتگو کا آغاز ایک سچے لفظ سے ہوتا ہے۔
                </p>
              </div>
            </div>

            {/* Form */}

            <div className="contact-form-card">
              <div
                className="contact-form-decoration"
                aria-hidden="true"
              >
                <Feather
                  size={120}
                  strokeWidth={0.7}
                />
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Literary Quote */}

      <section
        className="contact-quote-section"
        aria-label="ادبی اقتباس"
      >
        <div className="contact-quote-inner">
          <Quote
            className="contact-quote-icon"
            size={48}
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <blockquote>
            کچھ لفظ فاصلے مٹا دیتے ہیں،
            <br />
            اور کچھ خاموشیوں کو زبان دے دیتے ہیں۔
          </blockquote>

          <div
            className="contact-divider"
            aria-hidden="true"
          >
            <span />

            <Sparkle size={16} />

            <span />
          </div>

          <p>ورق</p>
        </div>
      </section>

      {/* Explore More */}

      <section
        className="contact-explore-section"
        aria-labelledby="contact-explore-title"
      >
        <div className="contact-explore-inner">
          <div
            className="contact-divider"
            aria-hidden="true"
          >
            <span />

            <BookOpen
              size={28}
              strokeWidth={1.2}
            />

            <span />
          </div>

          <h2 id="contact-explore-title">
            لفظوں کا سفر جاری رکھیے
          </h2>

          <p>
            کتابوں، غزلوں اور نظموں کی دنیا میں مزید کچھ
            دریافت کریں۔
          </p>

          <div className="contact-explore-actions">
            <Link
              href="/library"
              className="contact-explore-primary"
            >
              <LibraryBig
                size={19}
                strokeWidth={1.5}
              />

              <span>کتب خانہ دیکھیں</span>

              <ArrowUpLeft size={17} />
            </Link>

            <Link
              href="/poetry"
              className="contact-explore-secondary"
            >
              <Feather
                size={19}
                strokeWidth={1.5}
              />

              <span>شاعری پڑھیں</span>

              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}