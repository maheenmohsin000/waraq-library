"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  LayoutGrid,
  List,
  BookOpen,
  ArrowUpLeft,
  SlidersHorizontal,
  X,
  ChevronDown,
  LibraryBig,
} from "lucide-react";

import { books } from "@/data/books";

const categories = [
  { id: "all", label: "تمام کتابیں" },
  { id: "غزل", label: "غزل" },
  { id: "نظم", label: "نظم" },
  { id: "نثر", label: "نثر" },
];

const sortOptions = [
  { id: "default", label: "اصل ترتیب" },
  { id: "newest", label: "تازہ ترین" },
  { id: "oldest", label: "قدیم ترین" },
  { id: "alphabetical", label: "حروفِ تہجی" },
];

function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}

function normalizeText(value = "") {
  return String(value)
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ـ/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export default function LibraryCollection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [viewMode, setViewMode] = useState("grid");

  const filteredBooks = useMemo(() => {
    const query = normalizeText(searchQuery);

    const results = books.filter((book) => {
      const matchesCategory =
        activeCategory === "all" ||
        book.category === activeCategory;

      const searchableText = normalizeText(
        [
          book.title,
          book.author,
          book.category,
          book.description,
          book.id.replaceAll("-", " "),
          ...(book.keywords || []),
        ].join(" ")
      );

      const matchesSearch = searchableText.includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "newest") {
      results.sort((a, b) => Number(b.year) - Number(a.year));
    }

    if (sortBy === "oldest") {
      results.sort((a, b) => Number(a.year) - Number(b.year));
    }

    if (sortBy === "alphabetical") {
      results.sort((a, b) =>
        a.title.localeCompare(b.title, "ur")
      );
    }

    return results;
  }, [searchQuery, activeCategory, sortBy]);

  function resetFilters() {
    setSearchQuery("");
    setActiveCategory("all");
    setSortBy("default");
  }

  return (
    <section
      className="library-collection"
      aria-label="کتابوں کا مجموعہ"
    >
      <div className="library-container">
        {/* Search and controls */}

        <div className="library-toolbar">
          <div className="library-search">
            <Search size={21} strokeWidth={1.5} />

            <input
              type="search"
              placeholder="کتاب، مصنف یا صنف تلاش کریں۔۔۔"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              aria-label="کتاب تلاش کریں"
              dir="rtl"
            />

            {searchQuery && (
              <button
                type="button"
                className="library-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="تلاش صاف کریں"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <div className="library-controls">
            <div className="library-sort">
              <SlidersHorizontal
                size={18}
                strokeWidth={1.5}
              />

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                aria-label="کتابوں کی ترتیب"
              >
                {sortOptions.map((option) => (
                  <option
                    key={option.id}
                    value={option.id}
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

            <div className="library-view-toggle">
              <button
                type="button"
                className={
                  viewMode === "grid" ? "is-active" : ""
                }
                onClick={() => setViewMode("grid")}
                aria-label="گرڈ کی صورت میں دیکھیں"
                aria-pressed={viewMode === "grid"}
              >
                <LayoutGrid size={20} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                className={
                  viewMode === "list" ? "is-active" : ""
                }
                onClick={() => setViewMode("list")}
                aria-label="فہرست کی صورت میں دیکھیں"
                aria-pressed={viewMode === "list"}
              >
                <List size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Category filters */}

        <div className="library-filter-row">
          <div
            className="library-categories"
            role="group"
            aria-label="ادبی اصناف"
          >
            {categories.map((category) => {
              const count =
                category.id === "all"
                  ? books.length
                  : books.filter(
                      (book) =>
                        book.category === category.id
                    ).length;

              return (
                <button
                  type="button"
                  key={category.id}
                  className={`library-category ${
                    activeCategory === category.id
                      ? "is-active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(category.id)
                  }
                  aria-pressed={
                    activeCategory === category.id
                  }
                >
                  <span>{category.label}</span>

                  <span className="library-category-count">
                    {toUrduNumber(count)}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            className="library-result-count"
            aria-live="polite"
          >
            <span>
              {toUrduNumber(filteredBooks.length)}
            </span>

            {" از "}

            <span>{toUrduNumber(books.length)}</span>

            {" کتابیں"}
          </p>
        </div>

        {/* Books collection */}

        {filteredBooks.length > 0 ? (
          <div
            className={`library-books ${
              viewMode === "grid"
                ? "library-grid"
                : "library-list"
            }`}
          >
            {filteredBooks.map((book, index) => (
              <article
                key={book.id}
                className="library-card"
                style={{
                  "--card-index": index,
                }}
              >
                <Link
                  href={`/books/${book.id}`}
                  className="library-card-link"
                  aria-label={`${book.title} کی تفصیلات`}
                >
                  <div className="library-card-visual">
                    <span
                      className="library-card-number"
                      aria-hidden="true"
                    >
                      {toUrduNumber(
                        String(index + 1).padStart(2, "0")
                      )}
                    </span>

                    <div className="library-book">
                      <div className="library-book-cover">
                        <Image
                          src={book.cover}
                          alt={`${book.title} کا سرورق`}
                          fill
                          sizes={
                            viewMode === "list"
                              ? "140px"
                              : "(max-width: 600px) 45vw, (max-width: 1024px) 30vw, 250px"
                          }
                          style={{
                            objectFit: "contain",
                          }}
                        />
                      </div>

                      <div
                        className="library-book-pages"
                        aria-hidden="true"
                      />

                      <div
                        className="library-book-shadow"
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      className="library-card-arrow"
                      aria-hidden="true"
                    >
                      <ArrowUpLeft
                        size={19}
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>

                  <div className="library-card-content">
                    <div className="library-card-meta">
                      <span>{book.category}</span>

                      <span
                        className="library-meta-diamond"
                        aria-hidden="true"
                      />

                      <span>
                        {toUrduNumber(book.year)}
                      </span>
                    </div>

                    <h2 className="library-card-title">
                      {book.title}
                    </h2>

                    <p className="library-card-author">
                      {book.author}
                    </p>

                    {viewMode === "list" && (
                      <p className="library-card-description">
                        {book.description}
                      </p>
                    )}

                    <span className="library-read-link">
                      <BookOpen
                        size={17}
                        strokeWidth={1.5}
                      />

                      <span>مطالعہ کریں</span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="library-empty">
            <div className="library-empty-icon">
              <LibraryBig size={56} strokeWidth={1.2} />
            </div>

            <h2>کوئی کتاب نہیں ملی</h2>

            <p>
              اپنی تلاش کے الفاظ تبدیل کریں یا تمام کتابیں
              دوبارہ دیکھیں۔
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={resetFilters}
            >
              تمام کتابیں دیکھیں
            </button>
          </div>
        )}
      </div>
    </section>
  );
}