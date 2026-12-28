import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpLeft,
  ChevronLeft,
  BookOpen,
  CalendarDays,
  Feather,
  Layers,
  LibraryBig,
  ListOrdered,
  Sparkle,
} from "lucide-react";

import { books } from "@/data/books";
import BookActions from "./BookActions";

function toUrduNumber(value) {
  return String(value).replace(
    /\d/g,
    (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
  );
}

export default function BookDetails({ book }) {
  const relatedBooks = books
    .filter((item) => item.id !== book.id)
    .sort(
      (a, b) =>
        Number(b.category === book.category) -
        Number(a.category === book.category)
    )
    .slice(0, 4);

  return (
    <main className="book-details-page" dir="rtl">
      {/* Decorative background */}

      <div
        className="book-details-watermark"
        aria-hidden="true"
      >
        ورق
      </div>

      <div className="book-details-container">
        {/* Breadcrumb navigation */}

        <nav
          className="book-breadcrumb"
          aria-label="صفحے کا راستہ"
        >
          <Link href="/">ورق</Link>

          <ChevronLeft size={15} strokeWidth={1.5} />

          <Link href="/library">
            کتب خانہ
          </Link>

          <ChevronLeft size={15} strokeWidth={1.5} />

          <span aria-current="page">
            {book.title}
          </span>
        </nav>

        {/* Book introduction */}

        <section
          className="book-details-hero"
          aria-labelledby="book-details-title"
        >
          {/* Book information */}

          <div className="book-details-info">
            <div className="book-details-eyebrow">
              <span className="book-details-gold-line" />

              <Sparkle
                size={16}
                strokeWidth={1.4}
              />

              <span>کتاب کا تعارف</span>
            </div>

            <h1
              id="book-details-title"
              className="book-details-title"
            >
              {book.title}
            </h1>

            <Link
              href="/about"
              className="book-details-author"
            >
              <Feather size={20} strokeWidth={1.5} />

              <span>{book.author}</span>

              <ArrowUpLeft
                size={15}
                strokeWidth={1.5}
              />
            </Link>

            <div className="book-details-description">
              <p>{book.description}</p>
            </div>

            {/* Book metadata */}

            <dl className="book-details-meta">
              <div className="book-meta-item">
                <dt>
                  <Layers
                    size={19}
                    strokeWidth={1.5}
                  />

                  <span>ادبی صنف</span>
                </dt>

                <dd>{book.category}</dd>
              </div>

              <div className="book-meta-item">
                <dt>
                  <CalendarDays
                    size={19}
                    strokeWidth={1.5}
                  />

                  <span>سالِ اشاعت</span>
                </dt>

                <dd>{toUrduNumber(book.year)}</dd>
              </div>

              <div className="book-meta-item">
                <dt>
                  <BookOpen
                    size={19}
                    strokeWidth={1.5}
                  />

                  <span>ابواب</span>
                </dt>

                <dd>
                  {toUrduNumber(book.chapters.length)}
                </dd>
              </div>
            </dl>

            {/* Reading and download actions */}

            <BookActions
              book={{
                id: book.id,
                title: book.title,
                author: book.author,
                pdf: book.pdf,
              }}
            />
          </div>

          {/* Three-dimensional book cover */}

          <div className="book-details-visual">
            <div
              className="book-visual-circle book-circle-one"
              aria-hidden="true"
            />

            <div
              className="book-visual-circle book-circle-two"
              aria-hidden="true"
            />

            <div
              className="book-visual-circle book-circle-three"
              aria-hidden="true"
            />

            <div
              className="book-visual-star book-star-top"
              aria-hidden="true"
            >
              <Sparkle size={32} strokeWidth={1} />
            </div>

            <div
              className="book-visual-star book-star-bottom"
              aria-hidden="true"
            >
              <Sparkle size={22} strokeWidth={1} />
            </div>

            <div className="book-details-model">
              <div
                className="book-model-back"
                aria-hidden="true"
              />

              <div
                className="book-model-pages"
                aria-hidden="true"
              />

              <div
                className="book-model-spine"
                aria-hidden="true"
              />

              <div className="book-model-cover">
                <Image
                  src={book.cover}
                  alt={`${book.title} کا سرورق`}
                  width={480}
                  height={720}
                  sizes="(max-width: 768px) 65vw, 380px"
                  loading="eager"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />

                <div
                  className="book-model-shine"
                  aria-hidden="true"
                />
              </div>

              <div
                className="book-model-shadow"
                aria-hidden="true"
              />
            </div>

            <div
              className="book-visual-caption"
              aria-hidden="true"
            >
              <span />

              <span>
                {toUrduNumber(book.year)}
              </span>

              <span />
            </div>
          </div>
        </section>

        {/* Decorative divider */}

        <div
          className="book-details-divider"
          aria-hidden="true"
        >
          <span />

          <span>◆</span>

          <span />
        </div>

        {/* Table of contents */}

        <section
          className="book-chapters-section"
          aria-labelledby="book-chapters-title"
        >
          <div className="book-chapters-header">
            <div>
              <div className="book-details-eyebrow">
                <span className="book-details-gold-line" />

                <ListOrdered
                  size={19}
                  strokeWidth={1.5}
                />

                <span>کتاب کے اندر</span>
              </div>

              <h2 id="book-chapters-title">
                فہرستِ مضامین
              </h2>
            </div>

            <div className="book-chapters-count">
              <span>
                {toUrduNumber(
                  String(book.chapters.length).padStart(
                    2,
                    "0"
                  )
                )}
              </span>

              <span>ابواب</span>
            </div>
          </div>

          <ol className="book-chapters-list">
            {book.chapters.map((chapter, index) => (
              <li
                key={chapter.id}
                className="book-chapter-item"
              >
                <Link
                  href={`/reader/${book.id}?chapter=${encodeURIComponent(
                    chapter.id
                  )}`}
                  className="book-chapter-link"
                >
                  <div className="book-chapter-content">
                    <span className="book-chapter-number">
                      {toUrduNumber(
                        String(index + 1).padStart(2, "0")
                      )}
                    </span>

                    <span
                      className="book-chapter-separator"
                      aria-hidden="true"
                    />

                    <h3>{chapter.title}</h3>
                  </div>

                  <span className="book-chapter-read">
                    <span>مطالعہ کریں</span>

                    <ArrowUpLeft
                      size={20}
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Author introduction */}

        <section
          className="book-author-section"
          aria-labelledby="book-author-title"
        >
          <div className="book-author-image">
            <Image
              src="/images/author/mehr-ara-sahar.jpg"
              alt={book.author}
              width={140}
              height={140}
              style={{
                objectFit: "cover",
                objectPosition: "center 25%",
              }}
            />
          </div>

          <div className="book-author-content">
            <span className="book-author-label">
              مصنفہ کا تعارف
            </span>

            <h2 id="book-author-title">
              {book.author}
            </h2>

            <p>
              اردو شاعری اور نثر کی دنیا میں محبت،
              یادوں اور انسانی احساسات کو لفظوں میں
              سمیٹنے والی شاعرہ اور نثر نگار۔
            </p>
          </div>

          <Link
            href="/about"
            className="book-author-link"
          >
            <span>مزید جانیے</span>

            <ArrowUpLeft size={19} strokeWidth={1.5} />
          </Link>
        </section>

        {/* Related books */}

        {relatedBooks.length > 0 && (
          <section
            className="book-related-section"
            aria-labelledby="book-related-title"
          >
            <div className="book-related-header">
              <div>
                <div className="book-details-eyebrow">
                  <span className="book-details-gold-line" />

                  <LibraryBig
                    size={19}
                    strokeWidth={1.5}
                  />

                  <span>مزید مطالعہ</span>
                </div>

                <h2 id="book-related-title">
                  آپ کے لیے مزید کتابیں
                </h2>
              </div>

              <Link
                href="/library"
                className="book-related-all"
              >
                <span>تمام کتابیں دیکھیں</span>

                <ArrowUpLeft
                  size={19}
                  strokeWidth={1.5}
                />
              </Link>
            </div>

            <div className="book-related-grid">
              {relatedBooks.map((item) => (
                <article
                  key={item.id}
                  className="book-related-card"
                >
                  <Link href={`/books/${item.id}`}>
                    <div className="book-related-visual">
                      <div className="book-related-cover">
                        <Image
                          src={item.cover}
                          alt={`${item.title} کا سرورق`}
                          width={240}
                          height={360}
                          sizes="(max-width: 600px) 40vw, 200px"
                          style={{
                            width: "100%",
                            height: "auto",
                          }}
                        />
                      </div>
                    </div>

                    <div className="book-related-info">
                      <div className="book-related-meta">
                        <span>{item.category}</span>

                        <span aria-hidden="true">◆</span>

                        <span>
                          {toUrduNumber(item.year)}
                        </span>
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.author}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}