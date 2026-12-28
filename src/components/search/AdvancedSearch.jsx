"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Search,
  X,
  Clock3,
  TrendingUp,
  BookOpen,
  Feather,
  FileText,
  UserRound,
  ArrowUpLeft,
  SearchX,
  Trash2,
  Sparkle,
  LibraryBig,
} from "lucide-react";

import {
  searchLibrary,
  getRecentSearches,
  saveRecentSearch,
  removeRecentSearch,
  clearRecentSearches,
  normalizeSearchText,
} from "@/lib/searchEngine";

import { toUrduNumber } from "@/lib/readerStorage";

import SearchHighlight from "./SearchHighlight";

// ========================================
// SEARCH CATEGORIES
// ========================================

const searchTabs = [
  {
    id: "all",
    label: "تمام نتائج",
    icon: Search,
  },
  {
    id: "books",
    label: "کتابیں",
    icon: BookOpen,
  },
  {
    id: "poetry",
    label: "شاعری",
    icon: Feather,
  },
  {
    id: "chapters",
    label: "نثر",
    icon: FileText,
  },
  {
    id: "authors",
    label: "مصنفین",
    icon: UserRound,
  },
];

// ========================================
// SUGGESTED SEARCHES
// ========================================

const popularSearches = [
  "محبت",
  "خواب",
  "خاموش لفظ",
  "روشنی",
  "یادوں کا سفر",
  "احساس",
  "غزل",
  "مہر آرا سحر",
];

// ========================================
// RECENT SEARCH SUBSCRIPTION
// ========================================

const RECENT_EVENT = "waraq-search-updated";

function subscribeToRecentSearches(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(RECENT_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(RECENT_EVENT, callback);
  };
}

function getRecentSnapshot() {
  return JSON.stringify(getRecentSearches());
}

function getServerSnapshot() {
  return "[]";
}

function notifyRecentSearches() {
  window.dispatchEvent(new Event(RECENT_EVENT));
}

// ========================================
// MAIN SEARCH COMPONENT
// ========================================

export default function AdvancedSearch({
  initialQuery = "",
}) {
  const inputRef = useRef(null);

  const [query, setQuery] = useState(initialQuery);

  const [debouncedQuery, setDebouncedQuery] =
    useState(initialQuery);

  const [activeTab, setActiveTab] = useState("all");

  const [visibleCount, setVisibleCount] =
    useState(8);

  const recentSnapshot = useSyncExternalStore(
    subscribeToRecentSearches,
    getRecentSnapshot,
    getServerSnapshot
  );

  const recentSearches = useMemo(
    () => JSON.parse(recentSnapshot),
    [recentSnapshot]
  );

  // ========================================
  // SEARCH DEBOUNCE
  // ========================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // ========================================
  // SEARCH RESULTS
  // ========================================

  const results = useMemo(() => {
    return searchLibrary(debouncedQuery);
  }, [debouncedQuery]);

  const activeResults = results[activeTab] || [];

  const visibleResults = activeResults.slice(
    0,
    visibleCount
  );

  const hasQuery =
    normalizeSearchText(query).length > 0;

  const isSearching =
    query.trim() !== debouncedQuery;

  // ========================================
  // INPUT HANDLERS
  // ========================================

  function handleInputChange(event) {
    setQuery(event.target.value);
    setActiveTab("all");
    setVisibleCount(8);
  }

  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");
    setActiveTab("all");
    setVisibleCount(8);

    inputRef.current?.focus();
  }

  function selectSearch(value) {
    const selected = value.trim();

    if (!normalizeSearchText(selected)) {
      return;
    }

    setQuery(selected);
    setDebouncedQuery(selected);
    setActiveTab("all");
    setVisibleCount(8);

    saveRecentSearch(selected);
    notifyRecentSearches();

    inputRef.current?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!hasQuery) {
      return;
    }

    selectSearch(query);
  }

  function handleResultClick() {
    saveRecentSearch(debouncedQuery);
    notifyRecentSearches();
  }

  function handleRemoveRecent(value) {
    removeRecentSearch(value);
    notifyRecentSearches();
  }

  function handleClearHistory() {
    clearRecentSearches();
    notifyRecentSearches();
  }

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    setVisibleCount(8);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      clearSearch();
    }
  }

  // ========================================
  // COMPONENT UI
  // ========================================

  return (
    <div className="advanced-search" dir="rtl">
      {/* Search form */}

      <form
        className="advanced-search-form"
        onSubmit={handleSubmit}
        role="search"
        aria-label="کتب خانے میں تلاش"
      >
        <div className="advanced-search-input-wrapper">
          <Search
            className="advanced-search-icon"
            size={26}
            strokeWidth={1.5}
          />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className="advanced-search-input"
            placeholder="کتاب، غزل، نظم یا کوئی لفظ تلاش کریں۔۔۔"
            aria-label="تلاش کے الفاظ"
            autoComplete="off"
            maxLength={150}
            dir="auto"
          />

          {query.length > 0 && (
            <button
              type="button"
              className="advanced-search-clear"
              onClick={clearSearch}
              aria-label="تلاش صاف کریں"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          )}

          <button
            type="submit"
            className="advanced-search-submit"
            disabled={!hasQuery}
          >
            <span>تلاش کریں</span>

            <ArrowUpLeft
              size={19}
              strokeWidth={1.5}
            />
          </button>
        </div>
      </form>

      {/* Initial search state */}

      {!hasQuery && (
        <div className="search-discovery">
          {/* Recent searches */}

          {recentSearches.length > 0 && (
            <section className="recent-searches">
              <div className="search-group-header">
                <div className="search-group-heading">
                  <Clock3
                    size={21}
                    strokeWidth={1.5}
                  />

                  <h2>حالیہ تلاشیں</h2>
                </div>

                <button
                  type="button"
                  className="search-clear-history"
                  onClick={handleClearHistory}
                >
                  <Trash2
                    size={16}
                    strokeWidth={1.5}
                  />

                  <span>تمام صاف کریں</span>
                </button>
              </div>

              <div className="recent-search-list">
                {recentSearches.map((item) => (
                  <div
                    key={item}
                    className="recent-search-item"
                  >
                    <button
                      type="button"
                      className="recent-search-text"
                      onClick={() => selectSearch(item)}
                      dir="auto"
                    >
                      {item}
                    </button>

                    <button
                      type="button"
                      className="recent-search-remove"
                      onClick={() =>
                        handleRemoveRecent(item)
                      }
                      aria-label={`${item} کو حالیہ تلاشوں سے ہٹائیں`}
                    >
                      <X
                        size={15}
                        strokeWidth={1.5}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Suggested searches */}

          <section className="popular-searches">
            <div className="search-group-header">
              <div className="search-group-heading">
                <TrendingUp
                  size={21}
                  strokeWidth={1.5}
                />

                <h2>تلاش کی تجاویز</h2>
              </div>
            </div>

            <div className="popular-search-list">
              {popularSearches.map((item) => (
                <button
                  type="button"
                  key={item}
                  className="popular-search-item"
                  onClick={() => selectSearch(item)}
                >
                  <Sparkle
                    size={14}
                    strokeWidth={1.4}
                  />

                  <span>{item}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Explore library */}

          <section className="search-explore">
            <div className="search-explore-icon">
              <LibraryBig
                size={45}
                strokeWidth={1.2}
              />
            </div>

            <h2>لفظوں کی دنیا دریافت کریں</h2>

            <p>
              اپنی پسندیدہ کتاب، نظم یا غزل تلاش کریں
              اور مطالعے کے سفر کا آغاز کریں۔
            </p>

            <Link
              href="/library"
              className="search-explore-link"
            >
              <span>کتب خانہ دیکھیں</span>

              <ArrowUpLeft
                size={19}
                strokeWidth={1.5}
              />
            </Link>
          </section>
        </div>
      )}

      {/* Search loading state */}

      {hasQuery && isSearching && (
        <div
          className="search-loading"
          role="status"
        >
          <Search size={30} strokeWidth={1.3} />

          <span>تلاش جاری ہے۔۔۔</span>
        </div>
      )}

      {/* Search results */}

      {hasQuery && !isSearching && (
        <section
          className="search-results-section"
          aria-label="تلاش کے نتائج"
        >
          {/* Results summary */}

          <div className="search-results-summary">
            <div className="search-results-heading">
              <h2>
                نتائج برائے{" "}
                <span dir="auto">
                  ”{debouncedQuery}“
                </span>
              </h2>
            </div>

            <p
              className="search-total-count"
              aria-live="polite"
            >
              <span>
                {toUrduNumber(results.total)}
              </span>

              {" نتائج ملے"}
            </p>
          </div>

          {/* Category filters */}

          <div
            className="search-tabs"
            role="group"
            aria-label="نتائج کی اقسام"
          >
            {searchTabs.map((tab) => {
              const Icon = tab.icon;

              const count =
                tab.id === "all"
                  ? results.total
                  : results[tab.id].length;

              return (
                <button
                  type="button"
                  key={tab.id}
                  className={`search-tab ${
                    activeTab === tab.id
                      ? "is-active"
                      : ""
                  }`}
                  onClick={() =>
                    handleTabChange(tab.id)
                  }
                  aria-pressed={
                    activeTab === tab.id
                  }
                >
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                  />

                  <span>{tab.label}</span>

                  <span className="search-tab-count">
                    {toUrduNumber(count)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results list */}

          {activeResults.length > 0 ? (
            <>
              <div className="search-results-list">
                {visibleResults.map(
                  (result, index) => (
                    <article
                      key={`${result.type}-${result.id}`}
                      className={`search-result-card search-result-${result.type}`}
                      style={{
                        "--result-index": index,
                      }}
                    >
                      <Link
                        href={result.href}
                        className="search-result-link"
                        onClick={handleResultClick}
                      >
                        {/* Result image */}

                        <div className="search-result-visual">
                          {result.type === "author" ? (
                            <div className="search-result-portrait">
                              <Image
                                src={result.image}
                                alt={result.title}
                                width={110}
                                height={110}
                                style={{
                                  objectFit: "cover",
                                  objectPosition:
                                    "center 25%",
                                }}
                              />
                            </div>
                          ) : (
                            <div className="search-result-cover">
                              <Image
                                src={result.cover}
                                alt={
                                  result.bookTitle ||
                                  result.title
                                }
                                width={100}
                                height={150}
                                style={{
                                  width: "100%",
                                  height: "auto",
                                }}
                              />
                            </div>
                          )}
                        </div>

                        {/* Result information */}

                        <div className="search-result-info">
                          <div className="search-result-meta">
                            <span className="search-result-badge">
                              {result.type ===
                                "book" && (
                                <>
                                  <BookOpen
                                    size={15}
                                    strokeWidth={1.5}
                                  />

                                  کتاب
                                </>
                              )}

                              {result.type ===
                                "poetry" && (
                                <>
                                  <Feather
                                    size={15}
                                    strokeWidth={1.5}
                                  />

                                  شاعری
                                </>
                              )}

                              {result.type ===
                                "chapter" && (
                                <>
                                  <FileText
                                    size={15}
                                    strokeWidth={1.5}
                                  />

                                  نثر
                                </>
                              )}

                              {result.type ===
                                "author" && (
                                <>
                                  <UserRound
                                    size={15}
                                    strokeWidth={1.5}
                                  />

                                  مصنفہ
                                </>
                              )}
                            </span>

                            {result.category && (
                              <>
                                <span
                                  className="search-meta-diamond"
                                  aria-hidden="true"
                                >
                                  ◆
                                </span>

                                <span>
                                  {result.category}
                                </span>
                              </>
                            )}

                            {result.year && (
                              <>
                                <span
                                  className="search-meta-diamond"
                                  aria-hidden="true"
                                >
                                  ◆
                                </span>

                                <span>
                                  {toUrduNumber(
                                    result.year
                                  )}
                                </span>
                              </>
                            )}
                          </div>

                          {/* Highlighted title */}

                          <h3 className="search-result-title">
                            <SearchHighlight
                              text={result.title}
                              query={debouncedQuery}
                            />
                          </h3>

                          {/* Book title */}

                          {result.bookTitle && (
                            <p className="search-result-book-title">
                              کتاب —{" "}
                              <SearchHighlight
                                text={result.bookTitle}
                                query={debouncedQuery}
                              />
                            </p>
                          )}

                          {/* Author */}

                          {result.type !==
                            "author" && (
                            <p className="search-result-author">
                              <SearchHighlight
                                text={result.author}
                                query={debouncedQuery}
                              />
                            </p>
                          )}

                          {/* Author book count */}

                          {result.type ===
                            "author" && (
                            <p className="search-result-description">
                              {toUrduNumber(
                                result.bookCount
                              )}
                              {" شائع شدہ کتابیں"}
                            </p>
                          )}

                          {/* Book description */}

                          {result.description && (
                            <p className="search-result-description">
                              <SearchHighlight
                                text={
                                  result.description
                                }
                                query={debouncedQuery}
                              />
                            </p>
                          )}

                          {/* Matching chapter text */}

                          {result.excerpt && (
                            <p className="search-result-excerpt">
                              <SearchHighlight
                                text={result.excerpt}
                                query={debouncedQuery}
                              />
                            </p>
                          )}
                        </div>

                        {/* Result action */}

                        <div className="search-result-action">
                          <span>
                            {result.type === "author"
                              ? "تعارف"
                              : result.type === "book"
                              ? "تفصیلات"
                              : "مطالعہ کریں"}
                          </span>

                          <ArrowUpLeft
                            size={21}
                            strokeWidth={1.5}
                          />
                        </div>
                      </Link>
                    </article>
                  )
                )}
              </div>

              {/* Load more results */}

              {visibleCount < activeResults.length && (
                <div className="search-load-more">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount(
                        (previous) => previous + 8
                      )
                    }
                  >
                    <span>مزید نتائج دیکھیں</span>

                    <span>
                      (
                      {toUrduNumber(
                        activeResults.length -
                          visibleCount
                      )}
                      )
                    </span>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="search-empty">
              <div className="search-empty-icon">
                <SearchX
                  size={60}
                  strokeWidth={1.2}
                />
              </div>

              <h2>کوئی نتیجہ نہیں ملا</h2>

              <p>
                اپنی تلاش کے الفاظ تبدیل کریں یا کسی
                دوسری قسم کا انتخاب کریں۔
              </p>

              <div className="search-empty-actions">
                {results.total > 0 && (
                  <button
                    type="button"
                    className="search-empty-reset"
                    onClick={() =>
                      handleTabChange("all")
                    }
                  >
                    تمام نتائج دیکھیں
                  </button>
                )}

                <button
                  type="button"
                  className="search-empty-clear"
                  onClick={clearSearch}
                >
                  نئی تلاش کریں
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}