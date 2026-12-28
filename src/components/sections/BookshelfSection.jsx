"use client";

import {
  useRef,
  useState,
  useEffect,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BookOpen,
  Sparkle,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { books } from "@/data/books";

import TextReveal from "@/components/animations/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function formatUrduNumber(number) {
  return new Intl.NumberFormat("ur-PK-u-nu-arabext", {
    useGrouping: false,
    minimumIntegerDigits: 2,
  }).format(number);
}

export default function BookshelfSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [canGoPrevious, setCanGoPrevious] =
    useState(false);

  const [canGoNext, setCanGoNext] =
    useState(true);

  // Track scroll position

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    function updateScroll() {
      const items = Array.from(track.children);

      if (!items.length) return;

      const trackBounds = track.getBoundingClientRect();

      const firstItem = items[0].getBoundingClientRect();

      const lastItem =
        items[items.length - 1].getBoundingClientRect();

      let nearestIndex = 0;
      let nearestDistance = Infinity;

      items.forEach((item, index) => {
        const bounds = item.getBoundingClientRect();

        const distance = Math.abs(
          bounds.right - trackBounds.right
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      setCurrentIndex(nearestIndex);

      setCanGoPrevious(
        firstItem.right > trackBounds.right + 2
      );

      setCanGoNext(
        lastItem.left < trackBounds.left - 2
      );
    }

    updateScroll();

    track.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    const observer = new ResizeObserver(updateScroll);

    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", updateScroll);

      observer.disconnect();
    };
  }, []);

  // Bookshelf navigation

  function scrollBooks(direction) {
    const track = trackRef.current;

    if (!track) return;

    const items = track.children;

    if (items.length < 2) return;

    const first = items[0].getBoundingClientRect();

    const second = items[1].getBoundingClientRect();

    const distance = Math.abs(
      first.right - second.right
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollBy({
      left: direction === "next"
        ? -distance
        : distance,

      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  // Cinematic scroll entrance

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
       "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".shelf-book-item", {
            y: 65,
            opacity: 0,
            rotation: 3,

            duration: 1.1,
            stagger: 0.1,

            ease: "power3.out",

            clearProps: "transform,opacity",

            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 88%",
              once: true,
            },
          });

          gsap.from(".shelf-decorative-line", {
            scaleX: 0,

            transformOrigin: "right center",

            duration: 1.3,

            ease: "power3.inOut",

            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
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
      className="bookshelf-section"
      id="bookshelf"
      aria-labelledby="bookshelf-title"
    >
      <div className="bookshelf-container">

        {/* Editorial heading */}

        <div className="bookshelf-header">

          <div className="bookshelf-heading-area">

            <div className="bookshelf-eyebrow">
              <span className="shelf-decorative-line" />

              <Sparkle
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <span>ادبی خزانہ</span>
            </div>

            <TextReveal
              as="div"
              className="bookshelf-title-wrapper"
            >
              <h2 id="bookshelf-title">
                کتابوں کی دنیا
              </h2>
            </TextReveal>

            <TextReveal
              as="p"
              className="bookshelf-description"
              delay={0.15}
            >
              ہر کتاب ایک نئی دنیا، ہر ورق ایک نئی کہانی۔
              اپنی پسندیدہ کتاب کا انتخاب کریں اور لفظوں کے
              سفر کا آغاز کریں۔
            </TextReveal>

          </div>

          {/* Book counter */}

          <div className="bookshelf-counter">
            <span className="shelf-count-number">
              {formatUrduNumber(books.length)}
            </span>

            <span className="shelf-count-label">
              ادبی شاہکار
            </span>
          </div>

        </div>

        {/* Navigation controls */}

        <div className="bookshelf-toolbar">

          <div className="shelf-pagination">

            <span className="shelf-current">
              {formatUrduNumber(currentIndex + 1)}
            </span>

            <span className="shelf-pagination-line" />

            <span className="shelf-total">
              {formatUrduNumber(books.length)}
            </span>

          </div>

          <div className="shelf-navigation">

            <button
              type="button"
              className="shelf-arrow"
              onClick={() => scrollBooks("previous")}
              disabled={!canGoPrevious}
              aria-label="پچھلی کتاب"
              aria-controls="bookshelf-track"
            >
              <ArrowRight
                size={24}
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              className="shelf-arrow"
              onClick={() => scrollBooks("next")}
              disabled={!canGoNext}
              aria-label="اگلی کتاب"
              aria-controls="bookshelf-track"
            >
              <ArrowLeft
                size={24}
                strokeWidth={1.5}
              />
            </button>

          </div>
        </div>

        {/* Interactive bookshelf */}

        <div
          ref={trackRef}
          id="bookshelf-track"
          className="bookshelf-track"
          role="region"
          aria-label="کتابوں کا مجموعہ"
          tabIndex={0}
          data-lenis-prevent
        >
          {books.map((book, index) => (
            <article
              key={book.id}
              className="shelf-book-item"
            >

              {/* Book artwork */}

              <div className="shelf-book-stage">

                <span className="shelf-book-number">
                  {formatUrduNumber(index + 1)}
                </span>

                <Link
                  href={`/books/${book.id}`}
                  className="shelf-book-link"
                  aria-label={`${book.title} کی تفصیلات`}
                >
                  <div className="shelf-book-model">

                    <div className="shelf-book-pages" />

                    <div className="shelf-book-cover">

                      <Image
                        src={book.cover}
                        alt={book.title}
                        width={600}
                        height={900}
                        unoptimized
                      />

                      <div
                        className="shelf-book-reflection"
                        aria-hidden="true"
                      />

                    </div>

                    <div className="shelf-book-spine" />

                  </div>
                </Link>

                <div
                  className="shelf-book-shadow"
                  aria-hidden="true"
                />

              </div>

              {/* Book information */}

              <div className="shelf-book-information">

                <div className="shelf-book-meta">

                  <span>{book.category}</span>

                  <span
                    className="shelf-meta-diamond"
                    aria-hidden="true"
                  />

                  <span>
                    {formatUrduNumber(book.year)}
                  </span>

                </div>

                <h3 className="shelf-book-title">
                  <Link href={`/books/${book.id}`}>
                    {book.title}
                  </Link>
                </h3>

                <p className="shelf-book-author">
                  {book.author}
                </p>

                <Link
                  href={`/reader/${book.id}`}
                  className="shelf-read-link"
                >
                  <BookOpen
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>مطالعہ کریں</span>
                </Link>

              </div>
            </article>
          ))}
        </div>

        {/* Literary divider */}

        <div className="bookshelf-divider">
          <Image
            src="/images/decorative/golden-divider.svg"
            alt=""
            width={360}
            height={60}
          />
        </div>

        {/* Library CTA */}

        <div className="bookshelf-footer">

          <MagneticButton
            href="/library"
            className="btn-primary bookshelf-library-btn"
          >
            <span>تمام کتابیں دیکھیں</span>

            <ArrowUpLeft
              size={21}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </MagneticButton>

        </div>
      </div>
    </section>
  );
}