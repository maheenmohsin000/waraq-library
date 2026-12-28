"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Copy,
  Check,
  Share2,
  Feather,
  ArrowUpLeft,
  Sparkle,
} from "lucide-react";

import {
  getBookmarksSnapshot,
  getServerBookmarksSnapshot,
  subscribeToBookmarks,
  togglePoetryBookmark,
} from "@/lib/bookmarkStorage";

import { toUrduNumber } from "@/lib/readerStorage";

export default function PoetryCard({
  poem,
  index = 0,
}) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  const messageTimer = useRef(null);
  const copyTimer = useRef(null);

  // Bookmark subscription

  const snapshot = useSyncExternalStore(
    subscribeToBookmarks,
    getBookmarksSnapshot,
    getServerBookmarksSnapshot
  );

  const bookmarks = JSON.parse(snapshot);

  const isSaved = bookmarks.poetry.includes(
    poem.id
  );

  // Original reading link

  const readerHref =
    `/reader/${poem.bookId}?chapter=${poem.chapterId}`;

  // Complete poetry text

  const poetryText = [
    poem.title,
    "",
    poem.content.trim(),
    "",
    `— ${poem.author}`,
    `کتاب: ${poem.bookTitle}`,
  ].join("\n");

  // Cleanup timers

  useEffect(() => {
    return () => {
      clearTimeout(messageTimer.current);
      clearTimeout(copyTimer.current);
    };
  }, []);

  // Show temporary feedback

  function showMessage(text) {
    clearTimeout(messageTimer.current);

    setMessage(text);

    messageTimer.current = setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  // Copy poetry

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        poetryText
      );

      setCopied(true);

      showMessage(
        "شاعری نقل کر لی گئی ہے۔"
      );

      clearTimeout(copyTimer.current);

      copyTimer.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      showMessage(
        "شاعری نقل کرنے میں مسئلہ پیش آیا۔"
      );
    }
  }

  // Share poetry

  async function handleShare() {
    const url = new URL(
      readerHref,
      window.location.origin
    ).href;

    const shareData = {
      title: `${poem.title} — ${poem.author}`,
      text: poetryText,
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);

        showMessage(
          "شاعری شیئر کر دی گئی ہے۔"
        );

        return;
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
      }
    }

    // Clipboard fallback

    try {
      await navigator.clipboard.writeText(
        `${poetryText}\n\n${url}`
      );

      showMessage(
        "شاعری اور لنک نقل کر لیے گئے ہیں۔"
      );
    } catch {
      showMessage(
        "شیئر کرنے میں مسئلہ پیش آیا۔"
      );
    }
  }

  // Save or remove bookmark

  function handleBookmark() {
    const success = togglePoetryBookmark(
      poem.id
    );

    if (!success) {
      showMessage(
        "محفوظ کرنے میں مسئلہ پیش آیا۔"
      );

      return;
    }

    showMessage(
      isSaved
        ? "شاعری محفوظ فہرست سے ہٹا دی گئی ہے۔"
        : "شاعری محفوظ کر لی گئی ہے۔"
    );
  }

  // Poetry preview

  const previewVerses = poem.verses.slice(
    0,
    4
  );

  return (
    <article
      className="archive-poetry-card"
      aria-labelledby={`poem-${poem.id}`}
    >
      {/* Decorative card number */}

      <span
        className="archive-card-number"
        aria-hidden="true"
      >
        {toUrduNumber(
          String(index + 1).padStart(2, "0")
        )}
      </span>

      {/* Card header */}

      <div className="archive-card-header">
        <div className="archive-card-category">
          <Feather
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>
            {poem.category}
          </span>

          <span
            className="archive-meta-diamond"
            aria-hidden="true"
          >
            ◆
          </span>

          <span>
            {toUrduNumber(poem.year)}
          </span>
        </div>

        {/* Bookmark button */}

        <button
          type="button"
          className={
            isSaved
              ? "archive-bookmark-btn is-saved"
              : "archive-bookmark-btn"
          }
          onClick={handleBookmark}
          aria-pressed={isSaved}
          aria-label={
            isSaved
              ? `${poem.title} کو محفوظ فہرست سے ہٹائیں`
              : `${poem.title} محفوظ کریں`
          }
          title={
            isSaved
              ? "محفوظ فہرست سے ہٹائیں"
              : "محفوظ کریں"
          }
        >
          {isSaved ? (
            <BookmarkCheck
              size={21}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ) : (
            <Bookmark
              size={21}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* Poetry title */}

      <div className="archive-card-content">
        <h2
          id={`poem-${poem.id}`}
          className="archive-card-title"
        >
          <Link href={readerHref}>
            {poem.title}
          </Link>
        </h2>

        {/* Decorative divider */}

        <div
          className="archive-card-divider"
          aria-hidden="true"
        >
          <span />

          <Sparkle
            size={17}
            strokeWidth={1.3}
          />

          <span />
        </div>

        {/* Poetry verses */}

        <div
          className={
            poem.category === "غزل"
              ? "archive-card-verses is-ghazal"
              : "archive-card-verses is-nazm"
          }
        >
          {previewVerses.map(
            (verse, verseIndex) => (
              <p key={verseIndex}>
                {verse}
              </p>
            )
          )}

          {poem.verses.length > 4 && (
            <span
              className="archive-more-verses"
              aria-hidden="true"
            >
              ۔۔۔
            </span>
          )}
        </div>

        {/* Author */}

        <p className="archive-card-author">
          {poem.author}
        </p>
      </div>

      {/* Book reference */}

      <div className="archive-card-source">
        <Link
          href={`/books/${poem.bookId}`}
        >
          <BookOpen
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>
            {poem.bookTitle}
          </span>
        </Link>
      </div>

      {/* Card actions */}

      <div className="archive-card-footer">
        <Link
          href={readerHref}
          className="archive-read-link"
        >
          مکمل مطالعہ

          <ArrowUpLeft
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>

        <div className="archive-card-actions">

          {/* Copy */}

          <button
            type="button"
            className={
              copied
                ? "archive-action-btn is-copied"
                : "archive-action-btn"
            }
            onClick={handleCopy}
            aria-label={`${poem.title} نقل کریں`}
            title="نقل کریں"
          >
            {copied ? (
              <Check
                size={19}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            ) : (
              <Copy
                size={19}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            )}
          </button>

          {/* Share */}

          <button
            type="button"
            className="archive-action-btn"
            onClick={handleShare}
            aria-label={`${poem.title} شیئر کریں`}
            title="شیئر کریں"
          >
            <Share2
              size={19}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Feedback message */}

      <div
        className={
          message
            ? "archive-card-message is-visible"
            : "archive-card-message"
        }
        role="status"
        aria-live="polite"
      >
        {message}
      </div>
    </article>
  );
}