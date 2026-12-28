"use client";

import {
  useState,
  useSyncExternalStore,
} from "react";

import Link from "next/link";
import Image from "next/image";

import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  BookMarked,
  Feather,
  History,
  Trash2,
  ArrowUpLeft,
  Clock3,
  Check,
  X,
  Sparkle,
  LibraryBig,
} from "lucide-react";

import { books } from "@/data/books";
import { poetry } from "@/data/poetry";

import {
  getBookmarksSnapshot,
  getServerBookmarksSnapshot,
  subscribeToBookmarks,
  removeBookBookmark,
  removePoetryBookmark,
} from "@/lib/bookmarkStorage";

import {
  getReadingProgress,
  getReadingHistory,
  removeFromReadingHistory,
  toUrduNumber,
} from "@/lib/readerStorage";

// ========================================
// READING DATA
// ========================================

const READING_EVENT = "waraq-reading-updated";

function subscribeToReading(callback) {
  function handleStorage(event) {
    if (
      event.key === "waraq-reading-history" ||
      event.key === "waraq-reading-progress" ||
      event.key === null
    ) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(READING_EVENT, callback);
  window.addEventListener("pageshow", callback);
  window.addEventListener("focus", callback);

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      READING_EVENT,
      callback
    );

    window.removeEventListener("pageshow", callback);
    window.removeEventListener("focus", callback);
  };
}

function getReadingSnapshot() {
  const history = getReadingHistory();

  const progress = books
    .map((book) => getReadingProgress(book.id))
    .filter(Boolean);

  return JSON.stringify({
    history,
    progress,
  });
}

function getServerReadingSnapshot() {
  return null;
}

function notifyReadingUpdate() {
  window.dispatchEvent(
    new Event(READING_EVENT)
  );
}

// ========================================
// DATE FORMAT
// ========================================

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(
    "ur-PK-u-nu-arabext",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  ).format(date);
}

// ========================================
// EMPTY STATE
// ========================================

function EmptyState({
  icon: Icon,
  title,
  description,
  href,
  buttonText,
}) {
  return (
    <div className="bookmarks-empty">
      <div className="bookmarks-empty-icon">
        <Icon
          size={46}
          strokeWidth={1.2}
          aria-hidden="true"
        />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <Link
        href={href}
        className="bookmarks-primary-btn"
      >
        {buttonText}

        <ArrowUpLeft
          size={19}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

// ========================================
// READING PROGRESS BAR
// ========================================

function ProgressBar({ percentage }) {
  const progress = Math.round(
    Math.min(100, Math.max(0, percentage ?? 0))
  );

  return (
    <div className="bookmarks-progress">
      <div className="bookmarks-progress-header">
        <span>مطالعے کی پیش رفت</span>

        <span>
          {toUrduNumber(progress)}٪
        </span>
      </div>

      <div
        className="bookmarks-progress-track"
        role="progressbar"
        aria-label="مطالعے کی پیش رفت"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="bookmarks-progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}

// ========================================
// CONTINUE READING CARD
// ========================================

function ContinueReadingCard({
  book,
  progress,
}) {
  const chapter = book.chapters.find(
    (item) => item.id === progress.chapterId
  );

  return (
    <article className="continue-reading-card">
      <div className="continue-reading-cover">
        <Image
          src={book.cover}
          alt={book.title}
          width={180}
          height={270}
          className="continue-reading-image"
        />
      </div>

      <div className="continue-reading-info">
        <div className="bookmarks-card-meta">
          <span>{book.category}</span>

          <span aria-hidden="true">◆</span>

          <span>
            {toUrduNumber(book.year)}
          </span>
        </div>

        <h3>{book.title}</h3>

        <p className="bookmarks-card-author">
          {book.author}
        </p>

        {chapter && (
          <div className="continue-reading-chapter">
            <BookOpen
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>
              باب {toUrduNumber(chapter.id)}
              {" — "}
              {chapter.title}
            </span>
          </div>
        )}

        <ProgressBar
          percentage={progress.percentage}
        />

        {progress.updatedAt && (
          <div className="bookmarks-date">
            <Clock3
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>
              آخری مطالعہ{" "}
              {formatDate(progress.updatedAt)}
            </span>
          </div>
        )}

        <div className="bookmarks-card-actions">
          <Link
            href={`/reader/${book.id}`}
            className="bookmarks-primary-btn"
          >
            <BookOpen
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            مطالعہ جاری رکھیں
          </Link>

          <Link
            href={`/books/${book.id}`}
            className="bookmarks-text-link"
          >
            کتاب کی تفصیلات

            <ArrowUpLeft
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

// ========================================
// SAVED BOOK CARD
// ========================================

function SavedBookCard({
  book,
  onRemove,
}) {
  return (
    <article className="saved-book-card">
      <div className="saved-book-cover">
        <Link
          href={`/books/${book.id}`}
          aria-label={book.title}
        >
          <Image
            src={book.cover}
            alt={book.title}
            width={200}
            height={300}
            className="saved-book-image"
          />
        </Link>

        <button
          type="button"
          className="bookmarks-remove-btn"
          onClick={() => onRemove(book.id)}
          aria-label={`${book.title} کو محفوظ کتابوں سے ہٹائیں`}
          title="محفوظ کتابوں سے ہٹائیں"
        >
          <BookmarkCheck
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="saved-book-info">
        <div className="bookmarks-card-meta">
          <span>{book.category}</span>

          <span aria-hidden="true">◆</span>

          <span>
            {toUrduNumber(book.year)}
          </span>
        </div>

        <h3>
          <Link href={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="bookmarks-card-author">
          {book.author}
        </p>

        <Link
          href={`/reader/${book.id}`}
          className="bookmarks-text-link"
        >
          <BookOpen
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          مطالعہ کریں
        </Link>
      </div>
    </article>
  );
}

// ========================================
// SAVED POETRY CARD
// ========================================

function SavedPoetryCard({
  poem,
  onRemove,
}) {
  return (
    <article className="saved-poetry-card">
      <div className="saved-poetry-header">
        <div className="bookmarks-card-meta">
          <Feather
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>{poem.category}</span>
        </div>

        <button
          type="button"
          className="bookmarks-remove-btn"
          onClick={() => onRemove(poem.id)}
          aria-label={`${poem.title} کو محفوظ شاعری سے ہٹائیں`}
          title="محفوظ شاعری سے ہٹائیں"
        >
          <BookmarkCheck
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>

      <h3>{poem.title}</h3>

      <div
        className="bookmarks-ornament"
        aria-hidden="true"
      >
        <span />

        <Sparkle
          size={16}
          strokeWidth={1.3}
        />

        <span />
      </div>

      <div className="saved-poetry-verses">
        {poem.verses.slice(0, 4).map(
          (verse, index) => (
            <p key={index}>
              {verse}
            </p>
          )
        )}
      </div>

      <p className="saved-poetry-author">
        {poem.author}
      </p>

      <div className="saved-poetry-footer">
        <Link
          href={`/books/${poem.bookId}`}
          className="saved-poetry-source"
        >
          <BookOpen
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          {poem.bookTitle}
        </Link>

        <Link
          href={`/reader/${poem.bookId}?chapter=${poem.chapterId}`}
          className="bookmarks-text-link"
        >
          مکمل مطالعہ

          <ArrowUpLeft
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

// ========================================
// READING HISTORY CARD
// ========================================

function HistoryCard({
  book,
  history,
  progress,
  onRemove,
}) {
  const completed =
    progress?.percentage >= 100;

  return (
    <article className="reading-history-card">
      <Link
        href={`/books/${book.id}`}
        className="reading-history-cover"
      >
        <Image
          src={book.cover}
          alt={book.title}
          width={90}
          height={135}
        />
      </Link>

      <div className="reading-history-info">
        <div className="bookmarks-card-meta">
          <span>{book.category}</span>

          <span aria-hidden="true">◆</span>

          <span>
            {toUrduNumber(book.year)}
          </span>
        </div>

        <h3>
          <Link href={`/books/${book.id}`}>
            {book.title}
          </Link>
        </h3>

        <p className="bookmarks-card-author">
          {book.author}
        </p>

        <div className="bookmarks-date">
          <Clock3
            size={15}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <span>
            {formatDate(history.lastRead)}
          </span>
        </div>

        {completed ? (
          <div className="bookmarks-completed">
            <Check
              size={16}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            مطالعہ مکمل
          </div>
        ) : progress ? (
          <ProgressBar
            percentage={progress.percentage}
          />
        ) : null}
      </div>

      <div className="reading-history-actions">
        <Link
          href={
            completed
              ? `/reader/${book.id}?chapter=${book.chapters[0].id}`
              : `/reader/${book.id}`
          }
          className="bookmarks-text-link"
        >
          {completed
            ? "دوبارہ پڑھیں"
            : "مطالعہ جاری رکھیں"}

          <ArrowUpLeft
            size={17}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>

        <button
          type="button"
          className="bookmarks-history-remove"
          onClick={() => onRemove(book.id)}
          aria-label={`${book.title} کو تاریخ سے ہٹائیں`}
          title="تاریخ سے ہٹائیں"
        >
          <Trash2
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}

// ========================================
// MAIN BOOKMARKS DASHBOARD
// ========================================

export default function BookmarksDashboard() {
  const [activeTab, setActiveTab] =
    useState("continue");

  const [message, setMessage] = useState("");

  const [confirmClear, setConfirmClear] =
    useState(false);

  // Bookmark subscription

  const bookmarksSnapshot = useSyncExternalStore(
    subscribeToBookmarks,
    getBookmarksSnapshot,
    getServerBookmarksSnapshot
  );

  // Reading subscription

  const readingSnapshot = useSyncExternalStore(
    subscribeToReading,
    getReadingSnapshot,
    getServerReadingSnapshot
  );

  const bookmarks = JSON.parse(
    bookmarksSnapshot
  );

  const reading = readingSnapshot
    ? JSON.parse(readingSnapshot)
    : {
        history: [],
        progress: [],
      };

  // Saved books

  const savedBooks = bookmarks.books
    .map((id) =>
      books.find((book) => book.id === id)
    )
    .filter(Boolean);

  // Saved poetry

  const savedPoetry = bookmarks.poetry
    .map((id) =>
      poetry.find((poem) => poem.id === id)
    )
    .filter(Boolean);

  // Continue reading

  const continueReading = reading.progress
    .filter(
      (item) =>
        item.chapterId != null &&
        item.percentage < 100
    )
    .sort(
      (a, b) =>
        (Date.parse(b.updatedAt) || 0) -
        (Date.parse(a.updatedAt) || 0)
    )
    .map((progress) => ({
      progress,

      book: books.find(
        (book) => book.id === progress.bookId
      ),
    }))
    .filter((item) => item.book);

  // Reading history

  const readingHistory = reading.history
    .map((history) => ({
      history,

      book: books.find(
        (book) => book.id === history.bookId
      ),

      progress: reading.progress.find(
        (item) => item.bookId === history.bookId
      ),
    }))
    .filter((item) => item.book);

  // Dashboard tabs

  const tabs = [
    {
      id: "continue",
      label: "مطالعہ جاری رکھیں",
      icon: BookOpen,
      count: continueReading.length,
    },
    {
      id: "books",
      label: "محفوظ کتابیں",
      icon: BookMarked,
      count: savedBooks.length,
    },
    {
      id: "poetry",
      label: "محفوظ شاعری",
      icon: Feather,
      count: savedPoetry.length,
    },
    {
      id: "history",
      label: "مطالعے کی تاریخ",
      icon: History,
      count: readingHistory.length,
    },
  ];

  const currentTab = tabs.find(
    (tab) => tab.id === activeTab
  );

  // Remove saved book

  function handleRemoveBook(bookId) {
    const success = removeBookBookmark(bookId);

    setMessage(
      success
        ? "کتاب محفوظ فہرست سے ہٹا دی گئی ہے۔"
        : "کتاب ہٹانے میں مسئلہ پیش آیا۔"
    );
  }

  // Remove saved poetry

  function handleRemovePoetry(poetryId) {
    const success =
      removePoetryBookmark(poetryId);

    setMessage(
      success
        ? "شاعری محفوظ فہرست سے ہٹا دی گئی ہے۔"
        : "شاعری ہٹانے میں مسئلہ پیش آیا۔"
    );
  }

  // Remove individual history item

  function handleRemoveHistory(bookId) {
    const success =
      removeFromReadingHistory(bookId);

    notifyReadingUpdate();

    setMessage(
      success
        ? "کتاب مطالعے کی تاریخ سے ہٹا دی گئی ہے۔"
        : "تاریخ تبدیل نہیں ہو سکی۔"
    );
  }

  // Clear history without deleting progress

  function handleClearHistory() {
    let success = true;

    for (const item of getReadingHistory()) {
      const removed =
        removeFromReadingHistory(item.bookId);

      if (!removed) {
        success = false;
      }
    }

    notifyReadingUpdate();

    setConfirmClear(false);

    setMessage(
      success
        ? "مطالعے کی تاریخ صاف کر دی گئی ہے۔"
        : "مکمل تاریخ صاف نہیں ہو سکی۔"
    );
  }

  // Switch dashboard section

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    setConfirmClear(false);
    setMessage("");
  }

  // Wait for browser storage data

  if (readingSnapshot === null) {
    return (
      <div
        className="bookmarks-loading"
        role="status"
      >
        <Bookmark
          size={32}
          strokeWidth={1.4}
          aria-hidden="true"
        />

        <p>
          محفوظ صفحات لوڈ ہو رہے ہیں۔۔۔
        </p>
      </div>
    );
  }

  return (
    <div className="bookmarks-dashboard">

      {/* Dashboard navigation */}

      <div
        className="bookmarks-tabs"
        role="group"
        aria-label="محفوظ صفحات کے حصے"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              className={
                activeTab === tab.id
                  ? "bookmarks-tab is-active"
                  : "bookmarks-tab"
              }
              aria-pressed={
                activeTab === tab.id
              }
              aria-controls="bookmarks-results"
              onClick={() =>
                handleTabChange(tab.id)
              }
            >
              <Icon
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>{tab.label}</span>

              <span className="bookmarks-tab-count">
                {toUrduNumber(tab.count)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Status message */}

      {message && (
        <div
          className="bookmarks-message"
          role="status"
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="پیغام بند کریں"
          >
            <X
              size={18}
              strokeWidth={1.5}
            />
          </button>
        </div>
      )}

      {/* Section heading */}

      <div className="bookmarks-section-header">
        <div>
          <h2 id="bookmarks-section-title">
            {currentTab.label}
          </h2>

          <span className="bookmarks-section-count">
            {toUrduNumber(currentTab.count)}
            {" "}
            {activeTab === "poetry"
              ? "ادبی تخلیقات"
              : "کتابیں"}
          </span>
        </div>

        {activeTab === "history" &&
          readingHistory.length > 0 && (
            <button
              type="button"
              className="bookmarks-clear-btn"
              onClick={() =>
                setConfirmClear(true)
              }
            >
              <Trash2
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              تاریخ صاف کریں
            </button>
          )}
      </div>

      {/* Clear history confirmation */}

      {confirmClear && activeTab === "history" && (
        <div
          className="bookmarks-confirmation"
          role="group"
          aria-label="تاریخ صاف کرنے کی تصدیق"
        >
          <div>
            <h3>
              کیا آپ مطالعے کی تاریخ صاف کرنا چاہتے ہیں؟
            </h3>

            <p>
              آپ کی محفوظ کتابیں، شاعری اور مطالعے
              کی پیش رفت برقرار رہے گی۔
            </p>
          </div>

          <div className="bookmarks-confirm-actions">
            <button
              type="button"
              className="bookmarks-primary-btn"
              onClick={handleClearHistory}
            >
              ہاں، صاف کریں
            </button>

            <button
              type="button"
              className="bookmarks-secondary-btn"
              onClick={() =>
                setConfirmClear(false)
              }
            >
              منسوخ کریں
            </button>
          </div>
        </div>
      )}

      {/* Dashboard results */}

      <section
        id="bookmarks-results"
        className="bookmarks-results"
        aria-labelledby="bookmarks-section-title"
      >

        {/* Continue reading */}

        {activeTab === "continue" &&
          (continueReading.length > 0 ? (
            <div className="continue-reading-grid">
              {continueReading.map(
                ({ book, progress }) => (
                  <ContinueReadingCard
                    key={book.id}
                    book={book}
                    progress={progress}
                  />
                )
              )}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="مطالعے کا سفر شروع کریں"
              description="جن کتابوں کا مطالعہ آپ ادھورا چھوڑیں گے، وہ یہاں نظر آئیں گی۔"
              href="/library"
              buttonText="کتب خانہ دیکھیں"
            />
          ))}

        {/* Saved books */}

        {activeTab === "books" &&
          (savedBooks.length > 0 ? (
            <div className="saved-books-grid">
              {savedBooks.map((book) => (
                <SavedBookCard
                  key={book.id}
                  book={book}
                  onRemove={handleRemoveBook}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={BookMarked}
              title="ابھی کوئی کتاب محفوظ نہیں"
              description="اپنی پسندیدہ کتابوں کو محفوظ کریں تاکہ دوبارہ آسانی سے پڑھ سکیں۔"
              href="/library"
              buttonText="کتابیں دریافت کریں"
            />
          ))}

        {/* Saved poetry */}

        {activeTab === "poetry" &&
          (savedPoetry.length > 0 ? (
            <div className="saved-poetry-grid">
              {savedPoetry.map((poem) => (
                <SavedPoetryCard
                  key={poem.id}
                  poem={poem}
                  onRemove={handleRemovePoetry}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Feather}
              title="ابھی کوئی شاعری محفوظ نہیں"
              description="دل کو چھو لینے والے اشعار محفوظ کریں اور جب چاہیں دوبارہ پڑھیں۔"
              href="/poetry"
              buttonText="شاعری دیکھیں"
            />
          ))}

        {/* Reading history */}

        {activeTab === "history" &&
          (readingHistory.length > 0 ? (
            <div className="reading-history-list">
              {readingHistory.map(
                ({ book, history, progress }) => (
                  <HistoryCard
                    key={book.id}
                    book={book}
                    history={history}
                    progress={progress}
                    onRemove={
                      handleRemoveHistory
                    }
                  />
                )
              )}
            </div>
          ) : (
            <EmptyState
              icon={History}
              title="مطالعے کی تاریخ خالی ہے"
              description="آپ جن کتابوں کا مطالعہ کریں گے، ان کی تفصیل یہاں موجود ہوگی۔"
              href="/library"
              buttonText="مطالعہ شروع کریں"
            />
          ))}
      </section>

      {/* Dashboard footer */}

      <div className="bookmarks-dashboard-footer">
        <Link
          href="/library"
          className="bookmarks-text-link"
        >
          <LibraryBig
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          کتب خانے میں واپس جائیں

          <ArrowUpLeft
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}