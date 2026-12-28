"use client";

import { useRef } from "react";

import {
  ArrowUpLeft,
  Sparkle,
  Feather,
  Quote,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { author } from "@/data/author";

import TextReveal from "@/components/animations/TextReveal";
import ImageReveal from "@/components/animations/ImageReveal";
import Parallax from "@/components/animations/Parallax";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Urdu number formatting

const urduNumberFormatter = new Intl.NumberFormat(
  "ur-PK-u-nu-arabext",
  {
    useGrouping: false,
  }
);

function formatNumber(number) {
  return urduNumberFormatter.format(number);
}

export default function AuthorSection() {
  const sectionRef = useRef(null);
  const statisticsRef = useRef(null);

  // Cinematic scroll animations

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          // Decorative frame animation

          gsap.from(".author-image-frame", {
            scale: 0.88,
            opacity: 0,

            duration: 1.5,

            ease: "power3.out",

            scrollTrigger: {
              trigger: ".author-portrait",
              start: "top 80%",
              once: true,
            },
          });

          // Decorative golden line

          gsap.from(".author-gold-line", {
            scaleX: 0,

            transformOrigin: "right center",

            duration: 1.2,

            ease: "power3.inOut",

            scrollTrigger: {
              trigger: ".author-eyebrow",
              start: "top 85%",
              once: true,
            },
          });

          // Portrait caption

          gsap.from(".author-image-caption", {
            y: 40,
            opacity: 0,

            duration: 1.1,
            delay: 0.3,

            ease: "power3.out",

            scrollTrigger: {
              trigger: ".author-portrait",
              start: "top 70%",
              once: true,
            },
          });

          // Quotation animation

          gsap.from(".author-quotation", {
            y: 35,
            opacity: 0,

            duration: 1.1,

            ease: "power3.out",

            scrollTrigger: {
              trigger: ".author-quotation",
              start: "top 88%",
              once: true,
            },
          });

          // Animated statistics

          const counters = gsap.utils.toArray(
            ".author-stat-number",
            statisticsRef.current
          );

          const counterAnimations = counters.map(
            (element, index) => {
              const target = Number(element.dataset.value);

              const counter = {
                value: 0,
              };

              const animation = gsap.to(counter, {
                value: target,

                duration: 1.8,
                delay: index * 0.15,

                ease: "power2.out",

                scrollTrigger: {
                  trigger: statisticsRef.current,
                  start: "top 85%",
                  once: true,
                },

                onUpdate: () => {
                  element.textContent = formatNumber(
                    Math.round(counter.value)
                  );
                },

                onComplete: () => {
                  element.textContent =
                    formatNumber(target);
                },
              });

              return {
                animation,
                element,
                target,
              };
            }
          );

          // Statistics entrance

          gsap.from(".author-stat-item", {
            y: 25,
            opacity: 0,

            duration: 0.8,
            stagger: 0.15,

            ease: "power3.out",

            scrollTrigger: {
              trigger: statisticsRef.current,
              start: "top 88%",
              once: true,
            },
          });

          // Biography button

          gsap.from(".author-cta", {
            y: 25,
            opacity: 0,

            duration: 0.9,

            ease: "power3.out",

            scrollTrigger: {
              trigger: ".author-cta",
              start: "top 90%",
              once: true,
            },
          });

          return () => {
            counterAnimations.forEach(
              ({ element, target }) => {
                element.textContent = formatNumber(target);
              }
            );
          };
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
      className="author-section"
      id="author"
      aria-labelledby="author-heading"
    >
      {/* Background decorations */}

      <div
        className="author-background"
        aria-hidden="true"
      >
        <div className="author-background-circle" />

        <div className="author-background-word">
          ورق
        </div>
      </div>

      <div className="author-container">

        {/* Right side biography */}

        <div className="author-content">

          {/* Section label */}

          <div className="author-eyebrow">
            <span className="author-gold-line" />

            <Sparkle
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <span>{author.subtitle}</span>
          </div>

          {/* Main heading */}

          <TextReveal
            as="div"
            className="author-heading-wrapper"
          >
            <h2 id="author-heading">
              {author.heading}
            </h2>
          </TextReveal>

          {/* Author name */}

          <TextReveal
            as="h3"
            className="author-name"
            delay={0.1}
          >
            {author.name}
          </TextReveal>

          {/* Introduction */}

          <TextReveal
            as="p"
            className="author-introduction"
            delay={0.15}
          >
            {author.introduction}
          </TextReveal>

          {/* Short biography */}

          <TextReveal
            as="p"
            className="author-biography"
            delay={0.2}
          >
            {author.shortBiography}
          </TextReveal>

          {/* Literary quotation */}

          <blockquote className="author-quotation">

            <Quote
              className="author-quote-icon"
              size={38}
              strokeWidth={1.2}
              aria-hidden="true"
            />

            <p>{author.quote}</p>

            <cite>{author.name}</cite>

          </blockquote>

          {/* Animated statistics */}

          <div
            ref={statisticsRef}
            className="author-statistics"
          >
            {author.statistics.map((stat) => (
              <div
                key={stat.id}
                className="author-stat-item"
              >
                <span
                  className="author-stat-number"
                  data-value={stat.value}
                  aria-hidden="true"
                >
                  {formatNumber(stat.value)}
                </span>

                <span className="sr-only">
                  {formatNumber(stat.value)}
                </span>

                <span className="author-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Biography button */}

          <div className="author-cta">

            <MagneticButton
              href="/about"
              className="btn-primary author-button"
              strength={0.2}
            >
              <span>مصنفہ کے بارے میں مزید جانیے</span>

              <ArrowUpLeft
                size={21}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </MagneticButton>

          </div>

          {/* Fictional content disclosure */}

          {author.isFictional && (
            <p className="author-demo-note">
              {author.demoNotice}
            </p>
          )}

        </div>

        {/* Left side portrait */}

        <div className="author-visual">

          <Parallax speed={5}>

            <figure className="author-portrait">

              {/* Golden decorative frame */}

              <div
                className="author-image-frame"
                aria-hidden="true"
              />

              {/* Decorative corner */}

              <div
                className="author-frame-corner"
                aria-hidden="true"
              >
                <Sparkle
                  size={32}
                  strokeWidth={1.2}
                />
              </div>

              {/* Author photograph */}

              <div className="author-image-wrapper">

               <ImageReveal
  src={author.portrait}
  alt="فرضی مصنفہ مہر آرا سحر کی تخیلاتی تصویر"
  aspectRatio="4 / 5"
  duration={1.6}
  objectPosition="center 35%"
  sizes="(max-width: 600px) 80vw, (max-width: 900px) 60vw, (max-width: 1200px) 40vw, 480px"
/>

                <div
                  className="author-image-overlay"
                  aria-hidden="true"
                />

              </div>

              {/* Portrait caption */}

              <figcaption className="author-image-caption">

                <Feather
                  size={30}
                  strokeWidth={1.3}
                  aria-hidden="true"
                />

                <div className="author-caption-content">

                  <span className="author-caption-name">
                    {author.name}
                  </span>

                  <span className="author-caption-title">
                    {author.title}
                  </span>

                </div>

              </figcaption>

              {/* Author life years */}

              <div
                className="author-life-years"
                dir="ltr"
              >
                <span>
                  {formatNumber(author.birthYear)}
                </span>

                <span className="author-year-line" />

                <span>
                  {formatNumber(author.deathYear)}
                </span>
              </div>

            </figure>

          </Parallax>

        </div>
      </div>
    </section>
  );
}