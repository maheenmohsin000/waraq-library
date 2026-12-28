"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpLeft,
  BookOpen,
  Sparkle,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import MagneticButton from "@/components/ui/MagneticButton";

import { books } from "@/data/books";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const heroBookIds = [
  "yadon-ka-safar",
  "khwabon-ki-duniya",
  "roshni",
  "khamosh-lafz",
];

const heroBooks = heroBookIds
  .map((id) => books.find((book) => book.id === id))
  .filter(Boolean);

export default function HeroSection() {
  const heroRef = useRef(null);
  const backgroundRef = useRef(null);
  const showcaseRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const hero = heroRef.current;
      const background = backgroundRef.current;
      const showcase = showcaseRef.current;

      if (!hero || !background || !showcase) return;

      const media = gsap.matchMedia();

      // Cinematic entrance animation

      media.add(
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  () => {
          let introPlayed = false;

          try {
            introPlayed =
              sessionStorage.getItem("waraq-intro") ===
              "played";
          } catch {
            introPlayed = true;
          }

          const timeline = gsap.timeline({
            delay: introPlayed ? 0.1 : 1.65,
          });

          timeline
            .fromTo(
              background,
              {
                scale: 1.12,
              },
              {
                scale: 1,
                duration: 2.8,
                ease: "power3.out",
              },
              0
            )

            .from(
              ".hero-eyebrow",
              {
                y: 25,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
              },
              0.1
            )

            .fromTo(
              ".hero-heading-line",
              {
                y: 55,
                opacity: 0,
                clipPath: "inset(110% -15% -10% -15%)",
              },
              {
                y: 0,
                opacity: 1,
                clipPath: "inset(-30% -15% -30% -15%)",
                duration: 1.2,
                stagger: 0.16,
                ease: "power4.out",
                clearProps: "clipPath,transform,opacity",
              },
              0.2
            )

            .from(
              ".hero-description",
              {
                y: 30,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
              },
              0.65
            )

            .from(
              ".hero-actions",
              {
                y: 25,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
              },
              0.85
            )

            .from(
              ".hero-book-entrance",
              {
                y: 120,
                opacity: 0,
                rotation: 8,
                scale: 0.85,
                stagger: 0.15,
                duration: 1.4,
                ease: "power4.out",
              },
              0.25
            )

            .from(
              ".hero-scroll-indicator",
              {
                opacity: 0,
                duration: 0.7,
              },
              1.2
            );

          // Floating books

          const floatingBooks = gsap.utils.toArray(
            ".hero-book-float",
            hero
          );

          floatingBooks.forEach((book, index) => {
            gsap.to(book, {
              y: index % 2 === 0 ? -12 : 12,
              duration: 3.5 + index * 0.45,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          });
        }
      );

      // Desktop mouse parallax

      media.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const moveX = gsap.quickTo(showcase, "x", {
            duration: 1.1,
            ease: "power3.out",
          });

          const moveY = gsap.quickTo(showcase, "y", {
            duration: 1.1,
            ease: "power3.out",
          });

          const rotateY = gsap.quickTo(
            showcase,
            "rotationY",
            {
              duration: 1.2,
              ease: "power3.out",
            }
          );

          const handleMouseMove = contextSafe((event) => {
            const bounds = hero.getBoundingClientRect();

            const x =
              (event.clientX - bounds.left) /
                bounds.width -
              0.5;

            const y =
              (event.clientY - bounds.top) /
                bounds.height -
              0.5;

            moveX(x * 32);
            moveY(y * 24);
            rotateY(x * 10);
          });

          function resetPosition() {
            moveX(0);
            moveY(0);
            rotateY(0);
          }

          hero.addEventListener(
            "mousemove",
            handleMouseMove
          );

          hero.addEventListener(
            "mouseleave",
            resetPosition
          );

          return () => {
            hero.removeEventListener(
              "mousemove",
              handleMouseMove
            );

            hero.removeEventListener(
              "mouseleave",
              resetPosition
            );
          };
        }
      );

      // Background scroll parallax

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(background, {
            yPercent: 8,
            ease: "none",

            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      );

      return () => media.revert();
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      className="waraq-hero"
      aria-labelledby="hero-title"
    >
      {/* Background photography */}

      <div
        ref={backgroundRef}
        className="hero-background"
        aria-hidden="true"
      >
        <Image
  src="/images/hero-library.jpg"
  alt=""
  fill
  loading="eager"
  fetchPriority="high"
  quality={65}
  sizes="100vw"
  style={{
    objectFit: "cover",
    objectPosition: "center",
  }}
/>
      </div>

      {/* Cinematic overlay */}

      <div
        className="hero-overlay"
        aria-hidden="true"
      />

      {/* Decorative background */}

      <div
        className="hero-decoration"
        aria-hidden="true"
      >
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
      </div>

      <div className="hero-container">

        {/* Right side content */}

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-gold-line" />

            <Sparkle
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>اردو ادب کا ڈیجیٹل ورثہ</span>
          </div>

          <h1
            className="hero-heading"
            id="hero-title"
          >
            <span className="hero-heading-line">
              لفظوں کی دنیا،
            </span>{" "}

            <span className="hero-heading-line hero-heading-gold">
              یادوں کا سفر
            </span>
          </h1>

          <p className="hero-description">
            ادب، شاعری اور احساسات کا ایک منفرد
            ڈیجیٹل کتب خانہ۔
          </p>

          {/* CTA buttons */}

          <div className="hero-actions">

            <MagneticButton
              href="/reader/khamosh-lafz"
              className="btn-primary hero-primary-btn"
              strength={0.22}
            >
              <span>مطالعہ شروع کریں</span>

              <BookOpen
                size={21}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              href="/library"
              className="hero-secondary-btn"
              strength={0.18}
            >
              <span>کتب خانہ دیکھیں</span>

              <ArrowUpLeft
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </MagneticButton>

          </div>
        </div>

        {/* Left side book showcase */}

        <div className="hero-visual">

          <div
            className="hero-book-glow"
            aria-hidden="true"
          />

          <div
            ref={showcaseRef}
            className="hero-book-showcase"
          >
            {heroBooks.map((book, index) => (
              <div
                key={book.id}
                className={`hero-book-position book-position-${
                  index + 1
                }`}
              >
                <div className="hero-book-entrance">

                  <div className="hero-book-float">

                    <Link
                      href={`/books/${book.id}`}
                      className="hero-book"
                      aria-label={`${book.title} کی تفصیلات`}
                    >
                      <div className="hero-book-pages" />

                      <div className="hero-book-cover">
                        <Image
                          src={book.cover}
                          alt={book.title}
                          width={600}
                          height={900}
                          loading="eager"
                          unoptimized
                        />

                        <div
                          className="hero-book-shine"
                          aria-hidden="true"
                        />
                      </div>

                      <div
                        className="hero-book-spine"
                        aria-hidden="true"
                      />
                    </Link>

                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ground shadow */}

          <div
            className="hero-ground-shadow"
            aria-hidden="true"
          />
        </div>

      </div>

      {/* Scroll indicator */}

      <div
        className="hero-scroll-indicator"
        aria-hidden="true"
      >
        <span className="scroll-track">
          <span className="scroll-dot" />
        </span>

        <span>مزید دریافت کریں</span>
      </div>

      {/* Decorative bottom line */}

      <div
        className="hero-bottom-line"
        aria-hidden="true"
      />

    </section>
  );
}