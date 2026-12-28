"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  Feather,
  BookOpen,
  ArrowUpLeft,
  Sparkle,
  ChevronDown,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { author } from "@/data/author";
import { books } from "@/data/books";

import { toUrduNumber } from "@/lib/readerStorage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ========================================
// CHRONOLOGICAL TIMELINE
// ========================================

const timeline = [...author.timeline].sort(
  (a, b) => a.year - b.year
);

// ========================================
// AUTHOR TIMELINE
// ========================================

export default function AuthorTimeline() {
  const sectionRef = useRef(null);

  const progressRef = useRef(null);

  // ======================================
  // SCROLL ANIMATIONS
  // ======================================

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const items = gsap.utils.toArray(
            ".biography-timeline-item",
            sectionRef.current
          );

          // Timeline progress animation

          if (progressRef.current) {
            gsap.fromTo(
              progressRef.current,
              {
                scaleY: 0,
                transformOrigin: "top center",
              },
              {
                scaleY: 1,
                ease: "none",

                scrollTrigger: {
                  trigger:
                    progressRef.current.parentElement,

                  start: "top 75%",
                  end: "bottom 65%",

                  scrub: 0.6,
                },
              }
            );
          }

          // Individual milestone animations

          items.forEach((item) => {
            const content = item.querySelector(
              ".biography-timeline-content"
            );

            const marker = item.querySelector(
              ".biography-timeline-marker"
            );

            const year = item.querySelector(
              ".biography-timeline-year"
            );

            const animation = gsap.timeline({
              scrollTrigger: {
                trigger: item,

                start: "top 88%",

                toggleActions:
                  "play none none none",

                once: true,
              },
            });

            animation
              .from(marker, {
                scale: 0.4,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(1.6)",
              })

              .from(
                year,
                {
                  y: 20,
                  opacity: 0,
                  duration: 0.65,
                  ease: "power3.out",
                },
                "-=0.3"
              )

              .from(
                content,
                {
                  y: 32,
                  opacity: 0,
                  duration: 0.85,
                  ease: "power3.out",
                },
                "-=0.45"
              );
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: sectionRef,
    }
  );

  // ======================================
  // TIMELINE LAYOUT
  // ======================================

  return (
    <section
      ref={sectionRef}
      className="biography-timeline-section"
      aria-labelledby="biography-timeline-heading"
    >
      <div className="biography-container">

        {/* Section heading */}

        <div className="biography-section-header">

          <div className="biography-eyebrow">
            <span
              className="biography-eyebrow-line"
              aria-hidden="true"
            />

            <Feather
              size={19}
              strokeWidth={1.4}
              aria-hidden="true"
            />

            <span>
              زندگی کے اہم سنگِ میل
            </span>
          </div>

          <h2 id="biography-timeline-heading">
            ادبی سفر
          </h2>

          <p className="biography-section-description">
            زندگی کے مختلف ادوار، تخلیقی تجربات
            اور ان کتابوں کا سفر جنہوں نے ان کی
            ادبی شناخت کو تشکیل دیا۔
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

        {/* Timeline structure */}

        <div className="biography-timeline">

          {/* Vertical timeline track */}

          <div
            className="biography-timeline-track"
            aria-hidden="true"
          >
            <div
              ref={progressRef}
              className="biography-timeline-progress"
            />
          </div>

          {/* Timeline events */}

          <ol className="biography-timeline-list">
            {timeline.map((event, index) => {
              const relatedBook = event.bookId
                ? books.find(
                    (book) =>
                      book.id === event.bookId
                  )
                : null;

              const isFirst = index === 0;

              const isLast =
                index === timeline.length - 1;

              return (
                <li
                  key={
                    event.bookId ??
                    `${event.year}-${index}`
                  }
                  className={[
                    "biography-timeline-item",

                    relatedBook
                      ? "is-publication"
                      : "is-milestone",

                    isFirst ? "is-first" : "",

                    isLast ? "is-last" : "",
                  ].join(" ")}
                >

                  {/* Year */}

                  <div className="biography-timeline-year">
                    <time
                      dateTime={String(event.year)}
                    >
                      {toUrduNumber(event.year)}
                    </time>
                  </div>

                  {/* Timeline marker */}

                  <div
                    className="biography-timeline-marker"
                    aria-hidden="true"
                  >
                    <span className="biography-marker-inner">
                      {relatedBook ? (
                        <BookOpen
                          size={17}
                          strokeWidth={1.5}
                        />
                      ) : (
                        <Sparkle
                          size={17}
                          strokeWidth={1.4}
                        />
                      )}
                    </span>
                  </div>

                  {/* Timeline content */}

                  <div className="biography-timeline-content">

                    <details
                      className="biography-timeline-details"
                      open={isFirst || isLast}
                      onToggle={() => {
                        ScrollTrigger.refresh();
                      }}
                    >
                      <summary className="biography-timeline-summary">

                        <span className="biography-timeline-title">
                          {event.title}
                        </span>

                        <ChevronDown
                          size={20}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </summary>

                      <div className="biography-timeline-body">

                        <p>
                          {event.description}
                        </p>

                        {/* Related publication */}

                        {relatedBook && (
                          <Link
                            href={`/books/${relatedBook.id}`}
                            className="biography-timeline-link"
                          >
                            <BookOpen
                              size={17}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />

                            <span>
                              {relatedBook.title}
                            </span>

                            <ArrowUpLeft
                              size={17}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </details>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Timeline closing ornament */}

        <div
          className="biography-timeline-end"
          aria-hidden="true"
        >
          <span />

          <Feather
            size={24}
            strokeWidth={1.3}
          />

          <span />
        </div>
      </div>
    </section>
  );
}