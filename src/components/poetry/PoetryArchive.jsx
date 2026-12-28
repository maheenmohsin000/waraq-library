"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
  Feather,
  SlidersHorizontal,
  ChevronDown,
  ArrowDown,
  RotateCcw,
  BookOpen,
  Sparkle,
} from "lucide-react";

import { poetry } from "@/data/poetry";

import {
  normalizeSearchText,
} from "@/lib/searchEngine";

import {
  toUrduNumber,
} from "@/lib/readerStorage";

import PoetryCard from "./PoetryCard";

// ========================================
// ARCHIVE CONFIGURATION
// ========================================

const INITIAL_VISIBLE = 6;

const LOAD_MORE_COUNT = 4;

const categories = [
  {
    id: "all",
    label: "تمام شاعری",
  },
  {
    id: "غزل",
    label: "غزل",
  },
  {
    id: "نظم",
    label: "نظم",
  },
];

const sortOptions = [
  {
    value: "default",
    label: "اصل ترتیب",
  },
  {
    value: "newest",
    label: "نئی سے پرانی",
  },
  {
    value: "oldest",
    label: "پرانی سے نئی",
  },
  {
    value: "alphabetical",
    label: "حروفِ تہجی",
  },
];

// ========================================
// SEARCH HELPERS
// ========================================

function matchesSearch(poem, query) {
  if (!query) return true;

  const searchableText = [
    poem.title,
    poem.category,
    poem.author,
    poem.bookTitle,
    poem.content,
    poem.year,

    poem.id.replaceAll("-", " "),
    poem.bookId.replaceAll("-", " "),

    poem.category === "غزل"
      ? "ghazal gazal"
      : "nazm nazam",

    "mehr ara sahar",
  ].join(" ");

  return normalizeSearchText(
    searchableText
  ).includes(query);
}

// ========================================
// POETRY ARCHIVE
// ========================================

export default function PoetryArchive() {
  const [query, setQuery] = useState("");

  const [debouncedQuery, setDebouncedQuery] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [sortBy, setSortBy] =
    useState("default");

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_VISIBLE);

  // Debounced search

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  // Normalize search query

  const normalizedQuery = normalizeSearchText(
    debouncedQuery
  );

  // Search across poetry collection

  const searchedPoetry = useMemo(() => {
    return poetry.filter((poem) =>
      matchesSearch(poem, normalizedQuery)
    );
  }, [normalizedQuery]);

  // Dynamic category counts

  const categoryCounts = useMemo(() => {
    return {
      all: searchedPoetry.length,

      غزل: searchedPoetry.filter(
        (poem) => poem.category === "غزل"
      ).length,

      نظم: searchedPoetry.filter(
        (poem) => poem.category === "نظم"
      ).length,
    };
  }, [searchedPoetry]);

  // Category filtering and sorting

  const filteredPoetry = useMemo(() => {
    let results = [...searchedPoetry];

    if (activeCategory !== "all") {
      results = results.filter(
        (poem) =>
          poem.category === activeCategory
      );
    }

    switch (sortBy) {
      case "newest":
        results.sort(
          (a, b) => b.year - a.year
        );
        break;

      case "oldest":
        results.sort(
          (a, b) => a.year - b.year
        );
        break;

      case "alphabetical":
        results.sort((a, b) =>
          a.title.localeCompare(
            b.title,
            "ur-PK"
          )
        );
        break;

      default:
        break;
    }

    return results;
  }, [
    searchedPoetry,
    activeCategory,
    sortBy,
  ]);

  // Visible poetry cards

  const visiblePoetry = filteredPoetry.slice(
    0,
    visibleCount
  );

  const hasMore =
    visibleCount < filteredPoetry.length;

  const remainingCount =
    filteredPoetry.length - visiblePoetry.length;

  const hasFilters =
    query.trim() !== "" ||
    activeCategory !== "all" ||
    sortBy !== "default";

  // Search input

  function handleSearchChange(event) {
    setQuery(event.target.value);

    setVisibleCount(INITIAL_VISIBLE);
  }

  // Clear search

  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");

    setVisibleCount(INITIAL_VISIBLE);
  }

  // Category selection

  function handleCategoryChange(category) {
    setActiveCategory(category);

    setVisibleCount(INITIAL_VISIBLE);
  }

  // Sorting

  function handleSortChange(event) {
    setSortBy(event.target.value);

    setVisibleCount(INITIAL_VISIBLE);
  }

  // Load more

  function handleLoadMore() {
    setVisibleCount(
      (previous) =>
        previous + LOAD_MORE_COUNT
    );
  }

  // Reset everything

  function resetFilters() {
    setQuery("");
    setDebouncedQuery("");

    setActiveCategory("all");
    setSortBy("default");

    setVisibleCount(INITIAL_VISIBLE);
  }

  return (
    <div className="poetry-archive">

      {/* ====================================
          SEARCH AND SORT TOOLBAR
      ==================================== */}

      <div className="archive-toolbar">

        {/* Search */}

        <div
          className="archive-search"
          role="search"
        >
          <Search
            size={22}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <input
            type="text"
            dir="auto"
            value={query}
            onChange={handleSearchChange}
            placeholder="عنوان، شعر یا کوئی لفظ تلاش کریں۔۔۔"
            aria-label="شاعری تلاش کریں"
            autoComplete="off"
            maxLength={150}
          />

          {query && (
            <button
              type="button"
              className="archive-search-clear"
              onClick={clearSearch}
              aria-label="تلاش صاف کریں"
              title="تلاش صاف کریں"
            >
              <X
                size={18}
                strokeWidth={1.6}
              />
            </button>
          )}
        </div>

        {/* Sorting controls */}

        <div className="archive-toolbar-actions">

          <div className="archive-sort">
            <SlidersHorizontal
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <select
              value={sortBy}
              onChange={handleSortChange}
              aria-label="شاعری کی ترتیب"
            >
              {sortOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          {/* Reset filters */}

          {hasFilters && (
            <button
              type="button"
              className="archive-reset-btn"
              onClick={resetFilters}
              aria-label="تمام فلٹرز ختم کریں"
              title="تمام فلٹرز ختم کریں"
            >
              <RotateCcw
                size={19}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>

      {/* ====================================
          CATEGORY FILTERS
      ==================================== */}

      <div className="archive-filters">

        <div
          className="archive-categories"
          role="group"
          aria-label="شاعری کی اصناف"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={
                activeCategory === category.id
                  ? "archive-category-btn is-active"
                  : "archive-category-btn"
              }
              aria-pressed={
                activeCategory === category.id
              }
              aria-controls="archive-results"
              onClick={() =>
                handleCategoryChange(
                  category.id
                )
              }
            >
              {category.id === "all" && (
                <Feather
                  size={17}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}

              <span>
                {category.label}
              </span>

              <span className="archive-category-count">
                {toUrduNumber(
                  categoryCounts[category.id]
                )}
              </span>
            </button>
          ))}
        </div>

        {/* Results count */}

        <div
          className="archive-results-count"
          role="status"
          aria-live="polite"
        >
          <span>
            {toUrduNumber(
              filteredPoetry.length
            )}
          </span>

          <span>از</span>

          <span>
            {toUrduNumber(poetry.length)}
          </span>

          <span>ادبی تخلیقات</span>
        </div>
      </div>

      {/* ====================================
          ACTIVE SEARCH INFORMATION
      ==================================== */}

      {normalizedQuery && (
        <div className="archive-search-summary">
          <Search
            size={18}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <p>
            نتائج برائے
            {" "}

            <strong>
              “{debouncedQuery}”
            </strong>
          </p>

          <button
            type="button"
            onClick={clearSearch}
            aria-label="تلاش ختم کریں"
          >
            <X
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* ====================================
          POETRY RESULTS
      ==================================== */}

      <section
        id="archive-results"
        className="archive-results"
        aria-label="شاعری کا مجموعہ"
      >
        {visiblePoetry.length > 0 ? (
          <div className="archive-poetry-grid">
            {visiblePoetry.map(
              (poem, index) => (
                <PoetryCard
                  key={poem.id}
                  poem={poem}
                  index={index}
                />
              )
            )}
          </div>
        ) : (
          <div className="archive-empty">

            <div className="archive-empty-icon">
              <BookOpen
                size={48}
                strokeWidth={1.2}
                aria-hidden="true"
              />
            </div>

            <h2>
              کوئی نتیجہ نہیں ملا
            </h2>

            <p>
              اس تلاش سے متعلق کوئی غزل یا نظم
              دستیاب نہیں۔ کسی دوسرے لفظ سے تلاش
              کریں یا تمام شاعری دیکھیں۔
            </p>

            <button
              type="button"
              className="archive-empty-reset"
              onClick={resetFilters}
            >
              <RotateCcw
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              تمام شاعری دیکھیں
            </button>
          </div>
        )}
      </section>

      {/* ====================================
          LOAD MORE
      ==================================== */}

      {hasMore && (
        <div className="archive-load-more">

          <p>
            {toUrduNumber(
              visiblePoetry.length
            )}
            {" از "}
            {toUrduNumber(
              filteredPoetry.length
            )}
            {" تخلیقات دکھائی گئی ہیں"}
          </p>

          <div
            className="archive-loading-progress"
            aria-hidden="true"
          >
            <div
              className="archive-loading-fill"
              style={{
                width: `${
                  (visiblePoetry.length /
                    filteredPoetry.length) *
                  100
                }%`,
              }}
            />
          </div>

          <button
            type="button"
            className="archive-load-more-btn"
            onClick={handleLoadMore}
          >
            <span>
              مزید شاعری دیکھیں
            </span>

            <span className="archive-remaining-count">
              ({toUrduNumber(remainingCount)})
            </span>

            <ArrowDown
              size={19}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {/* ====================================
          END OF COLLECTION
      ==================================== */}

      {!hasMore && visiblePoetry.length > 0 && (
        <div className="archive-end">

          <div
            className="archive-end-divider"
            aria-hidden="true"
          >
            <span />

            <Sparkle
              size={19}
              strokeWidth={1.3}
            />

            <span />
          </div>

          <p>
            {hasFilters
              ? "تمام نتائج دکھا دیے گئے ہیں۔"
              : "آپ نے تمام شاعری دیکھ لی ہے۔"}
          </p>

          {hasFilters && (
            <button
              type="button"
              className="archive-show-all"
              onClick={resetFilters}
            >
              <RotateCcw
                size={16}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              تمام شاعری دیکھیں
            </button>
          )}
        </div>
      )}
    </div>
  );
}