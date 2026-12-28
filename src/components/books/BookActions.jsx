"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  BookOpen,
  Download,
  Bookmark,
  Share2,
  Check,
  X,
} from "lucide-react";

const STORAGE_KEY = "waraq-book-bookmarks";
const UPDATE_EVENT = "waraq-books-updated";

function getSavedBooks() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) {
      return [];
    }

    return saved.filter((id) => typeof id === "string");
  } catch {
    return [];
  }
}

function subscribe(callback) {
  function handleStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(UPDATE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(UPDATE_EVENT, callback);
  };
}

function getServerSnapshot() {
  return false;
}

export default function BookActions({ book }) {
  const [notification, setNotification] = useState("");
  const [isError, setIsError] = useState(false);

  const timeoutRef = useRef(null);

  const isBookmarked = useSyncExternalStore(
    subscribe,
    () => getSavedBooks().includes(book.id),
    getServerSnapshot
  );

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, []);

  function showNotification(message, error = false) {
    clearTimeout(timeoutRef.current);

    setNotification(message);
    setIsError(error);

    timeoutRef.current = setTimeout(() => {
      setNotification("");
    }, 3000);
  }

  // Bookmark functionality

  function handleBookmark() {
    try {
      const savedBooks = getSavedBooks();

      const alreadySaved = savedBooks.includes(book.id);

      const updatedBooks = alreadySaved
        ? savedBooks.filter((id) => id !== book.id)
        : [...savedBooks, book.id];

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedBooks)
      );

      window.dispatchEvent(new Event(UPDATE_EVENT));

      showNotification(
        alreadySaved
          ? "کتاب محفوظ فہرست سے ہٹا دی گئی"
          : "کتاب کامیابی سے محفوظ ہو گئی"
      );
    } catch {
      showNotification(
        "کتاب محفوظ کرنے میں مسئلہ پیش آیا",
        true
      );
    }
  }

  // Share functionality

  async function handleShare() {
    const url = window.location.href;

    const shareData = {
      title: `${book.title} | ورق`,
      text: `${book.title} — ${book.author}`,
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);

      showNotification("کتاب کا لنک کاپی ہو گیا");
    } catch {
      showNotification(
        "لنک کاپی کرنے میں مسئلہ پیش آیا",
        true
      );
    }
  }

  return (
    <div className="book-actions-wrapper">
      {/* Primary actions */}

      <div className="book-primary-actions">
        <Link
          href={`/reader/${book.id}`}
          className="book-action-button book-read-button"
        >
          <BookOpen size={21} strokeWidth={1.6} />

          <span>مطالعہ شروع کریں</span>
        </Link>

        <a
          href={book.pdf || `/pdfs/${book.id}.pdf`}
          download={`${book.id}.pdf`}
          className="book-action-button book-download-button"
        >
          <Download size={20} strokeWidth={1.6} />

          <span>پی ڈی ایف ڈاؤن لوڈ کریں</span>
        </a>
      </div>

      {/* Secondary actions */}

      <div className="book-secondary-actions">
        <button
          type="button"
          onClick={handleBookmark}
          aria-pressed={isBookmarked}
          className={`book-secondary-button ${
            isBookmarked ? "is-bookmarked" : ""
          }`}
        >
          <Bookmark
            size={19}
            strokeWidth={1.6}
            fill={isBookmarked ? "currentColor" : "none"}
          />

          <span>
            {isBookmarked
              ? "محفوظ ہو گئی"
              : "محفوظ کریں"}
          </span>
        </button>

        <span
          className="book-action-divider"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={handleShare}
          className="book-secondary-button"
        >
          <Share2 size={19} strokeWidth={1.6} />

          <span>شیئر کریں</span>
        </button>
      </div>

      {/* Notification */}

      <div
        className="book-notification-region"
        role="status"
        aria-live="polite"
      >
        {notification && (
          <div
            className={`book-notification ${
              isError ? "is-error" : ""
            }`}
          >
            {isError ? (
              <X size={18} strokeWidth={1.8} />
            ) : (
              <Check size={18} strokeWidth={1.8} />
            )}

            <span>{notification}</span>

            <button
              type="button"
              onClick={() => setNotification("")}
              aria-label="پیغام بند کریں"
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}