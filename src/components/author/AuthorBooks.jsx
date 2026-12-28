"use client";

import { useRef } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  BookOpen,
  LibraryBig,
  ArrowUpLeft,
  Sparkle,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { books } from "@/data/books";
import { author } from "@/data/author";

import { toUrduNumber } from "@/lib/readerStorage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ========================================
// AUTHOR PUBLICATIONS
// ========================================

const authorBooks = books
  .filter((book) => book.author === author.name)
  .sort((a, b) => a.year - b.year);

// ========================================
// AUTHOR BOOKS COMPONENT
// ========================================

export default function AuthorBooks() {
  const sectionRef = useRef(null);

  // Scroll reveal animations

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray(
            ".biography-book-card",
            sectionRef.current
          );

          cards.forEach((card) => {
            gsap.from(card, {
              y: 35,
              opacity: 0,

              duration: 0.85,

              ease: "power3.out",

              scrollTrigger: {
                trigger: card,

                start: "top 92%",

                toggleActions:
                  "play none none none",

                once: true,
              },
            });
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="biography-books-section"
      aria-labelledby="biography-books-heading"
    >
      <div className="biography-container">

        {/* Section header */}

        <div className="biography-section-header">

          <div className="biography-eyebrow">
            <span
              className="biography-eyebrow-line"
              aria-hidden="true"
            />

            <LibraryBig
              size={19}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <span>
              ادبی سرمایہ
            </span>
          </div>

          <h2 id="biography-books-heading">
            تصانیف
          </h2>

          <p className="biography-section-description">
            غزل، نظم اور نثر کے خوبصورت مجموعے،
            جن میں زندگی کے مختلف رنگ اور انسانی
            احساسات کی گہرائیاں سمٹ آئی ہیں۔
          </p>

          <div
            className="biography-section-divider"
            aria-hidden="true"
          >
            <span />

            <Sparkle
              size={18}
              strokeWidth={1.3}
            />

            <span />
          </div>
        </div>

        {/* Collection information */}

        <div className="biography-books-toolbar">

          <div className="biography-books-count">
            <BookOpen
              size={19}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>
              {toUrduNumber(authorBooks.length)}
              {" شائع شدہ کتابیں"}
            </span>
          </div>

          {authorBooks.length > 0 && (
            <div className="biography-books-years">
              <span>
                {toUrduNumber(
                  authorBooks[0].year
                )}
              </span>

              <span
                className="biography-years-line"
                aria-hidden="true"
              />

              <span>
                {toUrduNumber(
                  authorBooks[
                    authorBooks.length - 1
                  ].year
                )}
              </span>
            </div>
          )}
        </div>

        {/* Books collection */}

        <div className="biography-books-grid">
          {authorBooks.map((book, index) => (
            <article
              key={book.id}
              className="biography-book-card"
            >
              <Link
                href={`/books/${book.id}`}
                className="biography-book-link"
                aria-label={`${book.title} — کتاب کی تفصیلات`}
              >

                {/* Book cover */}

                <div className="biography-book-cover">

                  <span
                    className="biography-book-number"
                    aria-hidden="true"
                  >
                    {toUrduNumber(
                      String(index + 1).padStart(
                        2,
                        "0"
                      )
                    )}
                  </span>

                  <div className="biography-book-image-wrapper">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      width={240}
                      height={360}
                      sizes="(max-width: 600px) 35vw,
                             (max-width: 1000px) 25vw,
                             220px"
                      className="biography-book-image"
                    />
                  </div>

                  {/* Hover arrow */}

                  <span
                    className="biography-book-arrow"
                    aria-hidden="true"
                  >
                    <ArrowUpLeft
                      size={21}
                      strokeWidth={1.5}
                    />
                  </span>
                </div>

                {/* Book information */}

                <div className="biography-book-info">

                  <div className="biography-book-meta">
                    <span>
                      {book.category}
                    </span>

                    <span
                      className="biography-meta-diamond"
                      aria-hidden="true"
                    >
                      ◆
                    </span>

                    <span>
                      {toUrduNumber(book.year)}
                    </span>
                  </div>

                  <h3>
                    {book.title}
                  </h3>

                  <span className="biography-book-read">
                    <BookOpen
                      size={17}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                    کتاب کی تفصیلات
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Library button */}

        <div className="biography-books-footer">
          <Link
            href="/library"
            className="biography-primary-btn"
          >
            <LibraryBig
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            تمام کتابیں دیکھیں

            <ArrowUpLeft
              size={19}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}