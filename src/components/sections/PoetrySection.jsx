"use client";

import {
  useState,
  useRef,
  useEffect,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Bookmark,
  Copy,
  Check,
  Share2,
  Sparkle,
  Quote,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { featuredPoetry } from "@/data/poetry";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// LocalStorage settings

const STORAGE_KEY = "waraq-poetry-bookmarks";
const BOOKMARK_EVENT = "waraq-poetry-updated";

// Read saved bookmarks

function getBookmarks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

// Listen for bookmark changes

function subscribeToBookmarks(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(BOOKMARK_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(BOOKMARK_EVENT, callback);
  };
}

// Urdu number formatting

function formatNumber(number) {
  return new Intl.NumberFormat("ur-PK-u-nu-arabext", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(number);
}

export default function PoetrySection() {
  const sectionRef = useRef(null);
  const poetryRef = useRef(null);

  const feedbackTimer = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  const currentPoetry = featuredPoetry[currentIndex];

  const totalPoetry = featuredPoetry.length;

  // Check current bookmark status

  const isBookmarked = useSyncExternalStore(
    subscribeToBookmarks,

    () => getBookmarks().includes(currentPoetry?.id),

    () => false
  );

  // Feedback timer cleanup

  useEffect(() => {
    return () => {
      clearTimeout(feedbackTimer.current);
    };
  }, []);

  // Temporary Urdu feedback

  function showFeedback(message, isCopy = false) {
    clearTimeout(feedbackTimer.current);

    setFeedback(message);
    setCopied(isCopy);

    feedbackTimer.current = setTimeout(() => {
      setFeedback("");
      setCopied(false);
    }, 2500);
  }

  // Next poetry

  function nextPoetry() {
    if (!totalPoetry) return;

    setCurrentIndex(
      (previous) => (previous + 1) % totalPoetry
    );

    setCopied(false);
    setFeedback("");
  }

  // Previous poetry

  function previousPoetry() {
    if (!totalPoetry) return;

    setCurrentIndex(
      (previous) =>
        (previous - 1 + totalPoetry) % totalPoetry
    );

    setCopied(false);
    setFeedback("");
  }

  // Prepare poetry for copy and sharing

  function getPoetryText() {
    return `${currentPoetry.title}

${currentPoetry.content}

— ${currentPoetry.author}
کتاب: ${currentPoetry.bookTitle}

ورق — اردو ڈیجیٹل کتب خانہ`;
  }

  // Copy poetry

  async function copyPoetry() {
    try {
      await navigator.clipboard.writeText(
        getPoetryText()
      );

      showFeedback(
        "تحریر کاپی کر لی گئی ہے",
        true
      );
    } catch {
      showFeedback(
        "تحریر کاپی نہیں ہو سکی"
      );
    }
  }

  // Save or remove bookmark

  function toggleBookmark() {
    try {
      const bookmarks = getBookmarks();

      const alreadySaved = bookmarks.includes(
        currentPoetry.id
      );

      const updatedBookmarks = alreadySaved
        ? bookmarks.filter(
            (id) => id !== currentPoetry.id
          )
        : [...bookmarks, currentPoetry.id];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedBookmarks)
      );

      window.dispatchEvent(
        new Event(BOOKMARK_EVENT)
      );

      showFeedback(
        alreadySaved
          ? "محفوظ فہرست سے ہٹا دیا گیا"
          : "تحریر محفوظ کر لی گئی ہے"
      );
    } catch {
      showFeedback(
        "تحریر محفوظ نہیں ہو سکی"
      );
    }
  }

  // Share poetry

  async function sharePoetry() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: currentPoetry.title,
          text: getPoetryText(),
        });

        return;
      }

      await navigator.clipboard.writeText(
        getPoetryText()
      );

      showFeedback(
        "شیئر کرنے کے لیے تحریر کاپی کر لی گئی ہے",
        true
      );
    } catch (error) {
      if (error.name !== "AbortError") {
        showFeedback(
          "تحریر شیئر نہیں ہو سکی"
        );
      }
    }
  }

  // Section entrance animation

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          timeline

            .from(".poetry-section-heading", {
              opacity: 0,
              y: 40,
              duration: 1,
              ease: "power3.out",
            })

            .from(
              ".poetry-quote-icon",
              {
                opacity: 0,
                scale: 0.65,
                rotation: -12,
                duration: 1.1,
                ease: "power3.out",
              },
              "-=0.7"
            )

            .from(
              ".poetry-stage",
              {
                opacity: 0,
                y: 45,
                duration: 1,
                ease: "power3.out",
              },
              "-=0.75"
            )

            .from(
              ".poetry-controls",
              {
                opacity: 0,
                y: 25,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.55"
            );
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  // Animate poetry whenever selection changes

  useGSAP(
    () => {
      if (!poetryRef.current) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const elements =
            poetryRef.current.querySelectorAll(
              ".poetry-animated-item"
            );

          gsap.fromTo(
            elements,
            {
              opacity: 0,
              y: 28,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "opacity,transform",
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: poetryRef,
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  // Handle missing data

  if (!currentPoetry) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="poetry-section"
      id="featured-poetry"
      aria-labelledby="poetry-heading"
    >
      {/* Background decoration */}

      <div
        className="poetry-background"
        aria-hidden="true"
      >
        <div className="poetry-orbit poetry-orbit-one" />

        <div className="poetry-orbit poetry-orbit-two" />
      </div>

      <div className="poetry-container">

        {/* Section heading */}

        <div className="poetry-section-heading">

          <div className="poetry-eyebrow">
            <span className="poetry-gold-line" />

            <Sparkle
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>احساس کے رنگ</span>

            <span className="poetry-gold-line" />
          </div>

          <h2 id="poetry-heading">
            منتخب کلام
          </h2>

        </div>

        {/* Decorative quotation mark */}

        <div
          className="poetry-quote-icon"
          aria-hidden="true"
        >
          <Quote
            size={110}
            strokeWidth={0.8}
          />
        </div>

        {/* Poetry display */}

        <div className="poetry-stage">

          <div
            ref={poetryRef}
            className="poetry-display"
            aria-live="polite"
            aria-atomic="true"
          >

            <div className="poetry-category poetry-animated-item">
              {currentPoetry.category}
            </div>

            <h3 className="poetry-title poetry-animated-item">
              {currentPoetry.title}
            </h3>

            <blockquote className="poetry-verses">

              {currentPoetry.content
                .split(/\n\s*\n/)
                .map((stanza, index) => (
                  <p
                    key={`${currentPoetry.id}-${index}`}
                    className="poetry-stanza poetry-animated-item"
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {stanza}
                  </p>
                ))}

            </blockquote>

            {/* Author information */}

            <div className="poetry-author poetry-animated-item">

              <span className="poetry-author-line" />

              <span>{currentPoetry.author}</span>

              <span className="poetry-author-line" />

            </div>

            {/* Associated book */}

            <Link
              href={`/books/${currentPoetry.bookId}`}
              className="poetry-book-link poetry-animated-item"
            >
              <span>
                کتاب — {currentPoetry.bookTitle}
              </span>

              <ArrowUpLeft
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>

          </div>

          {/* Interactive action buttons */}

          <div className="poetry-actions">

            <button
              type="button"
              className="poetry-action-btn"
              onClick={copyPoetry}
              aria-label="تحریر کاپی کریں"
              title="کاپی کریں"
            >
              {copied ? (
                <Check size={21} strokeWidth={1.6} />
              ) : (
                <Copy size={21} strokeWidth={1.6} />
              )}
            </button>

            <button
              type="button"
              className={`poetry-action-btn ${
                isBookmarked ? "is-saved" : ""
              }`}
              onClick={toggleBookmark}
              aria-pressed={isBookmarked}
              aria-label="تحریر محفوظ کریں"
              title={
                isBookmarked
                  ? "محفوظ فہرست سے ہٹائیں"
                  : "محفوظ کریں"
              }
            >
              <Bookmark
                size={22}
                strokeWidth={1.6}
                fill={
                  isBookmarked
                    ? "currentColor"
                    : "none"
                }
              />
            </button>

            <button
              type="button"
              className="poetry-action-btn"
              onClick={sharePoetry}
              aria-label="تحریر شیئر کریں"
              title="شیئر کریں"
            >
              <Share2
                size={21}
                strokeWidth={1.6}
              />
            </button>

          </div>

          {/* Urdu feedback */}

          <div
            className="poetry-feedback"
            role="status"
            aria-live="polite"
          >
            {feedback}
          </div>

        </div>

        {/* Slider navigation */}

        <div className="poetry-controls">

          <button
            type="button"
            className="poetry-arrow"
            onClick={previousPoetry}
            aria-label="پچھلا کلام"
          >
            <ArrowRight
              size={25}
              strokeWidth={1.5}
            />
          </button>

          <div className="poetry-pagination">

            <span className="poetry-current">
              {formatNumber(currentIndex + 1)}
            </span>

            <div className="poetry-progress-track">

              <span
                className="poetry-progress-fill"
                style={{
                  width: `${
                    ((currentIndex + 1) /
                      totalPoetry) *
                    100
                  }%`,
                }}
              />

            </div>

            <span className="poetry-total">
              {formatNumber(totalPoetry)}
            </span>

          </div>

          <button
            type="button"
            className="poetry-arrow"
            onClick={nextPoetry}
            aria-label="اگلا کلام"
          >
            <ArrowLeft
              size={25}
              strokeWidth={1.5}
            />
          </button>

        </div>

        {/* Poetry archive link */}

        <div className="poetry-footer">

          <Link
            href="/poetry"
            className="poetry-archive-link"
          >
            <span>تمام کلام ملاحظہ کریں</span>

            <ArrowUpLeft
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}