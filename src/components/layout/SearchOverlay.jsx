"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  Search,
  X,
  ArrowUpLeft,
  BookOpen,
  Feather,
  FileText,
  UserRound,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { books } from "@/data/books";

import {
  searchLibrary,
  normalizeSearchText,
  saveRecentSearch,
} from "@/lib/searchEngine";

gsap.registerPlugin(useGSAP);

const resultLabels = {
  book: "کتاب",
  poetry: "شاعری",
  chapter: "باب",
  author: "مصنفہ",
};

const resultIcons = {
  book: BookOpen,
  poetry: Feather,
  chapter: FileText,
  author: UserRound,
};

function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}

export default function SearchOverlay() {
  const router = useRouter();

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const timelineRef = useRef(null);

  const [query, setQuery] = useState("");

  const [debouncedQuery, setDebouncedQuery] =
    useState("");

  const [isOpen, setIsOpen] = useState(false);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const hasQuery = Boolean(
    normalizeSearchText(debouncedQuery)
  );

  // Advanced search engine
  const searchData = useMemo(() => {
    if (!hasQuery) {
      return null;
    }

    return searchLibrary(debouncedQuery);
  }, [debouncedQuery, hasQuery]);

  // Featured books or live suggestions
  const results = useMemo(() => {
    if (!hasQuery) {
      return books
        .filter((book) => book.featured)
        .map((book) => ({
          ...book,
          type: "book",
          href: `/books/${book.id}`,
        }));
    }

    return searchData?.all?.slice(0, 6) ?? [];
  }, [hasQuery, searchData]);

  const totalResults = searchData?.total ?? 0;

  // Search animation
  useGSAP(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          paused: true,

          onReverseComplete: () => {
            dialog.close();
          },
        });

        timeline
          .fromTo(
            dialog,
            {
              clipPath: "inset(0% 0% 100% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.65,
              ease: "power4.inOut",
            }
          )

          .fromTo(
            dialog.querySelector(".search-content"),
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.3"
          );

        timelineRef.current = timeline;

        return () => {
          timelineRef.current = null;
        };
      }
    );

    return () => media.revert();
  });

  // Prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  function openSearch() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();

    setIsOpen(true);

    timelineRef.current?.timeScale(1).restart();

    inputRef.current?.focus();
  }

  function closeSearch() {
    const timeline = timelineRef.current;

    if (timeline && timeline.progress() > 0) {
      timeline.timeScale(1.6).reverse();
    } else {
      dialogRef.current?.close();
    }
  }

  function handleClose() {
    setIsOpen(false);
    setQuery("");
    setDebouncedQuery("");

    triggerRef.current?.focus({
      preventScroll: true,
    });
  }

  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");

    inputRef.current?.focus();
  }

  // Close overlay before navigation
  function handleNavigation() {
    timelineRef.current?.pause(0);

    dialogRef.current?.close();
  }

  // Save recent search
  function rememberSearch(value) {
    const searchTerm = value.trim();

    if (!normalizeSearchText(searchTerm)) {
      return;
    }

    saveRecentSearch(searchTerm);

    window.dispatchEvent(
      new Event("waraq-search-updated")
    );
  }

  // Open individual search result
  function handleResultClick() {
    if (hasQuery) {
      rememberSearch(debouncedQuery);
    }

    handleNavigation();
  }

  // Open full search page
  function handleSubmit(event) {
    event.preventDefault();

    const searchTerm = query.trim();

    if (!normalizeSearchText(searchTerm)) {
      inputRef.current?.focus();
      return;
    }

    rememberSearch(searchTerm);

    handleNavigation();

    router.push(
      `/search?q=${encodeURIComponent(searchTerm)}`
    );
  }

  return (
    <>
      {/* Navbar search trigger */}

      <button
        ref={triggerRef}
        type="button"
        className="navbar-icon navbar-item search-trigger"
        onClick={openSearch}
        aria-label="تلاش کریں"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Search
          size={23}
          strokeWidth={1.7}
        />
      </button>

      {/* Fullscreen search overlay */}

      <dialog
        ref={dialogRef}
        className="search-overlay"
        aria-labelledby="search-title"
        onClose={handleClose}
        onCancel={(event) => {
          event.preventDefault();
          closeSearch();
        }}
        data-lenis-prevent
      >
        <div className="search-content">

          {/* Header */}

          <div className="search-header">
            <span className="search-brand">
              ورق
            </span>

            <button
              type="button"
              className="search-close"
              onClick={closeSearch}
              aria-label="تلاش بند کریں"
            >
              <X
                size={30}
                strokeWidth={1.5}
              />
            </button>
          </div>

          <h2 id="search-title">
            آپ کیا تلاش کرنا چاہتے ہیں؟
          </h2>

          {/* Search form */}

          <form
            className="search-input-wrapper"
            onSubmit={handleSubmit}
            role="search"
          >
            <Search
              size={30}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <input
              ref={inputRef}
              type="text"
              dir="auto"
              value={query}
              maxLength={150}
              enterKeyHint="search"
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="کتاب، غزل، نظم یا کوئی لفظ تلاش کریں۔۔۔"
              aria-label="کتاب یا تحریر تلاش کریں"
              autoComplete="off"
            />

            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={clearSearch}
                aria-label="تلاش صاف کریں"
              >
                <X size={23} />
              </button>
            )}
          </form>

          {/* Results heading */}

          <div
            className="search-result-heading"
            role="status"
            aria-live="polite"
          >
            {hasQuery
              ? `تلاش کے نتائج — ${toUrduNumber(
                  totalResults
                )}`
              : "منتخب کتابیں"}
          </div>

          {/* Live search results */}

          {results.length > 0 ? (
            <div className="search-results">
              {results.map((result) => {
                const ResultIcon =
                  resultIcons[result.type] ??
                  BookOpen;

                const resultImage =
                  result.cover || result.image;

                return (
                  <Link
                    key={`${result.type}-${result.id}`}
                    href={result.href}
                    className="search-result-item"
                    onClick={handleResultClick}
                  >
                    {resultImage ? (
                      <Image
                        src={resultImage}
                        alt={result.title}
                        width={70}
                        height={105}
                      />
                    ) : (
                      <span
                        className="search-overlay-result-icon"
                        aria-hidden="true"
                      >
                        <ResultIcon
                          size={28}
                          strokeWidth={1.4}
                        />
                      </span>
                    )}

                    <div className="search-book-info">
                      <h3>{result.title}</h3>

                      <p>
                        {resultLabels[result.type]}

                        {(result.bookTitle ||
                          result.author ||
                          result.category) &&
                          " — "}

                        {result.bookTitle ||
                          result.author ||
                          result.category}
                      </p>
                    </div>

                    <ArrowUpLeft
                      size={24}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="search-empty">
              <BookOpen
                size={52}
                strokeWidth={1.2}
              />

              <h3>کوئی نتیجہ نہیں ملا</h3>

              <p>
                براہِ کرم کسی دوسرے لفظ سے تلاش کریں۔
              </p>
            </div>
          )}

          {/* View all results */}

          {hasQuery && totalResults > 0 && (
            <div className="search-overlay-footer">
              <button
                type="button"
                className="search-overlay-view-all"
                onClick={handleSubmit}
              >
                <span>تمام نتائج دیکھیں</span>

                <span>
                  ({toUrduNumber(totalResults)})
                </span>

                <ArrowUpLeft
                  size={19}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}

          {/* Advanced search link */}

          {!hasQuery && (
            <div className="search-overlay-footer">
              <Link
                href="/search"
                className="search-overlay-view-all"
                onClick={handleNavigation}
              >
                <Search
                  size={18}
                  strokeWidth={1.5}
                />

                <span>تفصیلی تلاش</span>

                <ArrowUpLeft
                  size={19}
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}