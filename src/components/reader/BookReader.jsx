"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ListOrdered,
  Sparkle,
} from "lucide-react";

import ReaderToolbar from "./ReaderToolbar";
import ReaderSidebar from "./ReaderSidebar";

import {
  getReaderSettings,
  saveReaderSettings,
  getReadingProgress,
  saveReadingProgress,
  addToReadingHistory,
  toUrduNumber,
} from "@/lib/readerStorage";

// ========================================
// CLIENT HYDRATION
// ========================================

function subscribeToHydration() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

// ========================================
// READER WRAPPER
// ========================================

export default function BookReader({ book }) {
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!hydrated) {
    return (
      <main className="reader-loading">
        <BookOpen size={42} strokeWidth={1.3} />

        <p role="status">
          کتاب کھل رہی ہے۔۔۔
        </p>
      </main>
    );
  }

  if (!book.chapters?.length) {
    return (
      <main className="reader-loading">
        <p>اس کتاب کے ابواب دستیاب نہیں ہیں۔</p>

        <Link href={`/books/${book.id}`}>
          کتاب کی تفصیلات
        </Link>
      </main>
    );
  }

  return (
    <ReaderContent
      key={book.id}
      book={book}
    />
  );
}

// ========================================
// MAIN READER
// ========================================

function ReaderContent({ book }) {
  const searchParams = useSearchParams();

  const readerRef = useRef(null);
  const scrollRef = useRef(null);
  const articleRef = useRef(null);

  const notificationTimer = useRef(null);

  const [settings, setSettings] = useState(
    getReaderSettings
  );

  const [chaptersOpen, setChaptersOpen] =
    useState(false);

  const [isFullscreen, setIsFullscreen] =
    useState(false);

  const [notification, setNotification] =
    useState("");

  const [savedProgress] = useState(() =>
    getReadingProgress(book.id)
  );

  const [progress, setProgress] = useState(
    savedProgress?.percentage ?? 0
  );

  const firstVisitRef = useRef(true);

  // ========================================
  // CHAPTER SELECTION
  // ========================================

  const chapterParameter =
    searchParams.get("chapter");

  const requestedChapter =
    chapterParameter ??
    savedProgress?.chapterId ??
    book.chapters[0].id;

  const matchedIndex = book.chapters.findIndex(
    (chapter) =>
      String(chapter.id) === String(requestedChapter)
  );

  const currentIndex =
    matchedIndex >= 0 ? matchedIndex : 0;

  const currentChapter =
    book.chapters[currentIndex];

  const totalChapters = book.chapters.length;

  const isFirstChapter = currentIndex === 0;

  const isLastChapter =
    currentIndex === totalChapters - 1;

  // ========================================
  // NOTIFICATIONS
  // ========================================

  const showNotification = useCallback((message) => {
    clearTimeout(notificationTimer.current);

    setNotification(message);

    notificationTimer.current = setTimeout(() => {
      setNotification("");
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(notificationTimer.current);
    };
  }, []);

  // ========================================
  // READING HISTORY
  // ========================================

  useEffect(() => {
    addToReadingHistory(book.id);
  }, [book.id]);

  // ========================================
  // READER SETTINGS
  // ========================================

  function handleSettingsChange(updatedSettings) {
    setSettings(updatedSettings);

    const saved =
      saveReaderSettings(updatedSettings);

    if (!saved) {
      showNotification(
        "ترتیبات محفوظ نہیں ہو سکیں"
      );
    }
  }

  // ========================================
  // FULLSCREEN MODE
  // ========================================

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(
        document.fullscreenElement ===
          readerRef.current
      );
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      if (!readerRef.current?.requestFullscreen) {
        showNotification(
          "مکمل اسکرین دستیاب نہیں ہے"
        );

        return;
      }

      await readerRef.current.requestFullscreen();
    } catch {
      showNotification(
        "مکمل اسکرین کھولنے میں مسئلہ پیش آیا"
      );
    }
  }

  // ========================================
  // CHAPTER NAVIGATION
  // ========================================

  const selectChapter = useCallback(
    (chapterId) => {
      const targetChapter = book.chapters.find(
        (chapter) =>
          String(chapter.id) === String(chapterId)
      );

      if (!targetChapter) {
        return;
      }

      if (
        String(targetChapter.id) ===
        String(currentChapter.id)
      ) {
        setChaptersOpen(false);
        return;
      }

      const url = new URL(window.location.href);

      url.searchParams.set(
        "chapter",
        String(targetChapter.id)
      );

      window.history.pushState(
        null,
        "",
        url.pathname + url.search + url.hash
      );

      setChaptersOpen(false);
    },
    [book.chapters, currentChapter.id]
  );

  const nextChapter = useCallback(() => {
    if (isLastChapter) {
      return;
    }

    selectChapter(
      book.chapters[currentIndex + 1].id
    );
  }, [
    book.chapters,
    currentIndex,
    isLastChapter,
    selectChapter,
  ]);

  const previousChapter = useCallback(() => {
    if (isFirstChapter) {
      return;
    }

    selectChapter(
      book.chapters[currentIndex - 1].id
    );
  }, [
    book.chapters,
    currentIndex,
    isFirstChapter,
    selectChapter,
  ]);

  // ========================================
    // ========================================
  // RESTORE READING POSITION
  // ========================================

  useLayoutEffect(() => {
    const container = scrollRef.current;

    if (!container) {
      return;
    }

    let cancelled = false;
    let frame;

    const shouldRestore =
      firstVisitRef.current &&
      chapterParameter === null &&
      savedProgress &&
      String(savedProgress.chapterId) ===
        String(currentChapter.id);

    function restorePosition() {
      if (cancelled) {
        return;
      }

      const maxScroll = Math.max(
        0,
        container.scrollHeight -
          container.clientHeight
      );

      if (shouldRestore) {
        container.scrollTop =
          savedProgress.percentage === 100
            ? maxScroll
            : Math.min(
                savedProgress.scrollPosition,
                maxScroll
              );
      } else {
        container.scrollTop = 0;
      }

      if (!firstVisitRef.current) {
        articleRef.current?.focus({
          preventScroll: true,
        });
      }
    }

    restorePosition();

    document.fonts.ready.then(() => {
      if (cancelled) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        restorePosition();
        firstVisitRef.current = false;
      });
    });

    return () => {
      cancelled = true;

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [
    currentChapter.id,
    chapterParameter,
    savedProgress,
  ]);

  // ========================================
  // READING PROGRESS AND AUTO SAVE
  // ========================================

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) {
      return;
    }

    let saveTimer;
    let animationFrame;

    function calculateProgress() {
      const scrollableHeight =
        container.scrollHeight -
        container.clientHeight;

      const chapterProgress =
        scrollableHeight > 0
          ? Math.min(
              1,
              Math.max(
                0,
                container.scrollTop /
                  scrollableHeight
              )
            )
          : 1;

      return Math.round(
        ((currentIndex + chapterProgress) /
          totalChapters) *
          100
      );
    }

    function savePosition() {
      saveReadingProgress(
        book.id,
        currentChapter.id,
        container.scrollTop,
        calculateProgress()
      );
    }

    function updateProgress() {
      setProgress(calculateProgress());

      clearTimeout(saveTimer);

      saveTimer = setTimeout(
        savePosition,
        350
      );
    }

    function handleScroll() {
      cancelAnimationFrame(animationFrame);

      animationFrame =
        window.requestAnimationFrame(
          updateProgress
        );
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        savePosition();
      }
    }

    const observer = new ResizeObserver(() => {
      handleScroll();
    });

    observer.observe(container);

    if (articleRef.current) {
      observer.observe(articleRef.current);
    }

    container.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "pagehide",
      savePosition
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    handleScroll();

    return () => {
      clearTimeout(saveTimer);
      cancelAnimationFrame(animationFrame);

      observer.disconnect();

      container.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "pagehide",
        savePosition
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [
    book.id,
    currentChapter.id,
    currentIndex,
    totalChapters,
  ]);

  // ========================================
  // KEYBOARD NAVIGATION
  // ========================================

  useEffect(() => {
    function handleKeyboard(event) {
      const target = event.target;

      if (
        chaptersOpen ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.shiftKey
      ) {
        return;
      }

      if (
        target instanceof HTMLElement &&
        (target.closest(
          "input, textarea, select, button, a, dialog"
        ) ||
          target.isContentEditable)
      ) {
        return;
      }

      // RTL navigation

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        nextChapter();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        previousChapter();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, [
    chaptersOpen,
    nextChapter,
    previousChapter,
  ]);

  // ========================================
  // READER CONTENT
  // ========================================

  const chapterContent = Array.isArray(
    currentChapter.content
  )
    ? currentChapter.content.join("\n\n")
    : String(currentChapter.content || "");

  const paragraphs = chapterContent
    .split(/\r?\n\s*\r?\n/)
    .filter((paragraph) => paragraph.trim());

  const isPoetry =
    book.category === "غزل" ||
    book.category === "نظم";

  return (
    <main
      ref={readerRef}
      className={`book-reader reader-theme-${settings.theme}`}
      dir="rtl"
      data-theme={settings.theme}
      style={{
        "--reader-font-size": `${settings.fontSize}px`,
        "--reader-line-height": settings.lineHeight,
      }}
    >
      {/* Reader toolbar */}

      <ReaderToolbar
        book={book}
        settings={settings}
        onSettingsChange={handleSettingsChange}
        onToggleChapters={() =>
          setChaptersOpen((previous) => !previous)
        }
        chaptersOpen={chaptersOpen}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Reading progress bar */}

      <div
        className="reader-top-progress"
        role="progressbar"
        aria-label="مطالعے کی پیش رفت"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="reader-top-progress-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Chapter sidebar */}

      <ReaderSidebar
        book={book}
        isOpen={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        currentChapterId={currentChapter.id}
        onChapterSelect={selectChapter}
        progress={progress}
      />

      {/* Scrollable reading area */}

      <div
        ref={scrollRef}
        className="reader-scroll-area"
        data-lenis-prevent=""
        tabIndex={0}
        role="region"
        aria-label="مطالعے کا صفحہ"
      >
        <article
          ref={articleRef}
          key={currentChapter.id}
          tabIndex={-1}
          className={`reader-article reader-width-${settings.readingWidth}`}
        >
          {/* Chapter header */}

          <header className="reader-chapter-header">
            <div className="reader-chapter-eyebrow">
              <span />

              <Sparkle
                size={17}
                strokeWidth={1.3}
              />

              <span>
                باب{" "}
                {toUrduNumber(currentIndex + 1)}
              </span>

              <Sparkle
                size={17}
                strokeWidth={1.3}
              />

              <span />
            </div>

            <h1
              className="reader-chapter-title"
              aria-live="polite"
            >
              {currentChapter.title}
            </h1>

            <p className="reader-chapter-author">
              {book.author}
            </p>

            <div
              className="reader-ornament"
              aria-hidden="true"
            >
              <span />
              <span>◆</span>
              <span />
            </div>
          </header>

          {/* Urdu reading content */}

          <div
            className={`reader-content ${
              isPoetry
                ? "reader-poetry"
                : "reader-prose"
            }`}
          >
            {paragraphs.map((paragraph, index) => (
              <p
                key={`${currentChapter.id}-${index}`}
                className="reader-paragraph"
                style={{
                  whiteSpace: "pre-line",
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* End ornament */}

          <div
            className="reader-end-ornament"
            aria-hidden="true"
          >
            <span />

            <Sparkle
              size={23}
              strokeWidth={1.2}
            />

            <span />
          </div>

          {/* Chapter navigation */}

          <nav
            className="reader-chapter-navigation"
            aria-label="ابواب کی تبدیلی"
          >
            <button
              type="button"
              className="reader-navigation-button"
              onClick={previousChapter}
              disabled={isFirstChapter}
            >
              <ArrowRight
                size={20}
                strokeWidth={1.6}
              />

              <span>پچھلا باب</span>
            </button>

            <button
              type="button"
              className="reader-navigation-index"
              onClick={() => setChaptersOpen(true)}
              aria-label="فہرستِ مضامین"
            >
              <ListOrdered
                size={20}
                strokeWidth={1.6}
              />

              <span>
                {toUrduNumber(currentIndex + 1)}
                {" / "}
                {toUrduNumber(totalChapters)}
              </span>
            </button>

            {isLastChapter ? (
              <Link
                href="/library"
                className="reader-navigation-button reader-finish-button"
              >
                <span>کتب خانہ</span>

                <BookOpen
                  size={19}
                  strokeWidth={1.5}
                />
              </Link>
            ) : (
              <button
                type="button"
                className="reader-navigation-button reader-next-button"
                onClick={nextChapter}
              >
                <span>اگلا باب</span>

                <ArrowLeft
                  size={20}
                  strokeWidth={1.6}
                />
              </button>
            )}
          </nav>

          {/* Last chapter message */}

          {isLastChapter && (
            <div className="reader-completion">
              <Check size={22} strokeWidth={1.5} />

              <span>اختتامِ کتاب</span>
            </div>
          )}
        </article>
      </div>

      {/* Reader footer */}

      <footer className="reader-footer">
        <span className="reader-footer-book">
          {book.title}
        </span>

        <span className="reader-footer-chapter">
          باب {toUrduNumber(currentIndex + 1)}
          {" از "}
          {toUrduNumber(totalChapters)}
        </span>

        <span className="reader-footer-percentage">
          {toUrduNumber(progress)}٪
        </span>
      </footer>

      {/* Notifications */}

      <div
        className="reader-notification-region"
        role="status"
        aria-live="polite"
      >
        {notification && (
          <div className="reader-notification">
            {notification}
          </div>
        )}
      </div>
    </main>
  );
}