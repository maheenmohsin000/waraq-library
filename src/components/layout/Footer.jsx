"use client";
import { useSyncExternalStore } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BookOpen,
  LibraryBig,
  Feather,
  Bookmark,
  Search,
  Mail,
  ArrowUp,
  ArrowUpLeft,
  Sparkle,
  Heart,
  UserRound,
} from "lucide-react";

import { toUrduNumber } from "@/lib/readerStorage";

const navigationLinks = [
  {
    title: "صفحۂ اول",
    href: "/",
  },
  {
    title: "کتب خانہ",
    href: "/library",
  },
  {
    title: "شاعری",
    href: "/poetry",
  },
  {
    title: "مصنفہ کا تعارف",
    href: "/about",
  },
  {
    title: "رابطہ",
    href: "/contact",
  },
];

const readingLinks = [
  {
    title: "تمام کتابیں",
    href: "/library",
    icon: LibraryBig,
  },
  {
    title: "غزلیں اور نظمیں",
    href: "/poetry",
    icon: Feather,
  },
  {
    title: "محفوظ صفحات",
    href: "/bookmarks",
    icon: Bookmark,
  },
  {
    title: "تلاش",
    href: "/search",
    icon: Search,
  },
];
function getCurrentYear() {
  return toUrduNumber(new Date().getFullYear());
}

function subscribeToYear(callback) {
  const interval = window.setInterval(
    callback,
    60 * 60 * 1000
  );

  return () => window.clearInterval(interval);
}
export default function Footer() {
  const pathname = usePathname();

  const currentYear = useSyncExternalStore(
  subscribeToYear,
  getCurrentYear,
  () => ""
);

  const hideFooter =
    pathname === "/reader" ||
    pathname.startsWith("/reader/") ||
    pathname === "/print" ||
    pathname.startsWith("/print/");

  if (hideFooter) {
    return null;
  }

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer
      className="site-footer"
      aria-label="ویب سائٹ کا اختتامی حصہ"
    >
      {/* Decorative Background */}

      <div
        className="footer-watermark"
        aria-hidden="true"
      >
        ورق
      </div>

      <div
        className="footer-orbit"
        aria-hidden="true"
      />

      <div className="footer-container">
        {/* Top Decoration */}

        <div
          className="footer-top-divider"
          aria-hidden="true"
        >
          <span />

          <Sparkle
            size={19}
            strokeWidth={1.3}
          />

          <span />
        </div>

        {/* Main Footer */}

        <div className="footer-grid">
          {/* Brand */}

          <div className="footer-brand">
            <Link
              href="/"
              className="footer-logo"
              aria-label="ورق — صفحۂ اول"
            >
              <div className="footer-logo-icon">
                <BookOpen
                  size={45}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />

                <Sparkle
                  className="footer-logo-sparkle"
                  size={14}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </div>

              <span>ورق</span>
            </Link>

            <p className="footer-tagline">
              لفظوں کی دنیا، یادوں کا سفر
            </p>

            <p className="footer-description">
              اردو ادب، شاعری اور انسانی احساسات کا ایک
              ڈیجیٹل کتب خانہ، جہاں ہر لفظ ایک کہانی اور
              ہر ورق ایک یاد اپنے اندر سمیٹے ہوئے ہے۔
            </p>

            <div className="footer-brand-divider">
              <span />

              <Feather
                size={20}
                strokeWidth={1.3}
                aria-hidden="true"
              />

              <span />
            </div>
          </div>

          {/* Navigation */}

          <nav
            className="footer-column"
            aria-labelledby="footer-navigation-title"
          >
            <h2 id="footer-navigation-title">
              اہم روابط
            </h2>

            <div
              className="footer-heading-line"
              aria-hidden="true"
            />

            <ul className="footer-links">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={
                      pathname === link.href
                        ? "footer-link is-active"
                        : "footer-link"
                    }
                    aria-current={
                      pathname === link.href
                        ? "page"
                        : undefined
                    }
                  >
                    <span
                      className="footer-link-dot"
                      aria-hidden="true"
                    />

                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Reading Links */}

          <nav
            className="footer-column"
            aria-labelledby="footer-reading-title"
          >
            <h2 id="footer-reading-title">
              مطالعہ
            </h2>

            <div
              className="footer-heading-line"
              aria-hidden="true"
            />

            <ul className="footer-links">
              {readingLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={
                        pathname === link.href
                          ? "footer-link is-active"
                          : "footer-link"
                      }
                      aria-current={
                        pathname === link.href
                          ? "page"
                          : undefined
                      }
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                      <span>{link.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Contact */}

          <div className="footer-column footer-contact">
            <h2>ہم سے رابطہ</h2>

            <div
              className="footer-heading-line"
              aria-hidden="true"
            />

            <p>
              کوئی سوال، تجویز یا دل کی بات؟
              اپنی رائے ہمارے ساتھ بانٹیں۔
            </p>

            <Link
              href="/contact"
              className="footer-contact-button"
            >
              <Mail
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>رابطہ کریں</span>

              <ArrowUpLeft
                size={17}
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/about"
              className="footer-author-link"
            >
              <UserRound
                size={17}
                strokeWidth={1.4}
                aria-hidden="true"
              />

              <span>مہر آرا سحر کو جانیے</span>
            </Link>
          </div>
        </div>

        {/* Literary Quote */}

        <div className="footer-quote">
          <span
            className="footer-quote-line"
            aria-hidden="true"
          />

          <Feather
            size={21}
            strokeWidth={1.3}
            aria-hidden="true"
          />

          <p>
            کتابیں خاموش رہ کر بھی بہت کچھ کہہ جاتی ہیں۔
          </p>

          <Feather
            size={21}
            strokeWidth={1.3}
            aria-hidden="true"
          />

          <span
            className="footer-quote-line"
            aria-hidden="true"
          />
        </div>

        {/* Bottom Bar */}

        <div className="footer-bottom">
          <p className="footer-copyright">
            <span dir="ltr">
              © {currentYear}
            </span>

            <span>ورق</span>

            <span
              className="footer-bottom-dot"
              aria-hidden="true"
            />

            <span>جملہ حقوق محفوظ ہیں۔</span>
          </p>

          <p className="footer-credit">
            <span>اردو ادب سے</span>

            <Heart
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>محبت کے ساتھ</span>
          </p>

          <button
            type="button"
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="صفحے کے آغاز پر واپس جائیں"
          >
            <span>اوپر جائیں</span>

            <span className="footer-back-top-icon">
              <ArrowUp
                size={19}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}