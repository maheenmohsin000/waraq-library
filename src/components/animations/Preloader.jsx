"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export default function Preloader() {
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const logoRef = useRef(null);
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (!container) return;

      let alreadyPlayed = false;

      try {
        alreadyPlayed =
          sessionStorage.getItem("waraq-intro") === "played";
      } catch {
        alreadyPlayed = false;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const isMobile = window.matchMedia(
  "(max-width: 1023px)"
).matches;

if (alreadyPlayed || reducedMotion || isMobile) {
  return;
}

if (window.getComputedStyle(container).display !== "grid") {
  return;
}

      const paths =
        logoRef.current.querySelectorAll("path");

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(container, {
            display: "none",
          });

          try {
            sessionStorage.setItem(
              "waraq-intro",
              "played"
            );
          } catch {
            // Continue normally if storage is unavailable.
          }
        },
      });

      timeline
        .set(container, {
          visibility: "visible",
        })

        .fromTo(
          logoRef.current,
          {
            scale: 0.85,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          0
        )

        .to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            stagger: 0.045,
            ease: "power2.inOut",
          },
          0
        )

        .fromTo(
          titleRef.current,
          {
            y: 35,
            opacity: 0,
            clipPath: "inset(100% 0% 0% 0%)",
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(-20% -20% -20% -20%)",
            duration: 0.75,
            ease: "power4.out",
          },
          0.35
        )

        .fromTo(
          [leftLineRef.current, rightLineRef.current],
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 0.65,
            ease: "power3.inOut",
          },
          0.45
        )

        .to(
          contentRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.3,
            ease: "power2.in",
          },
          1.25
        )

        .to(
          leftPanelRef.current,
          {
            xPercent: -102,
            rotationY: -12,
            duration: 0.95,
            ease: "power4.inOut",
          },
          1.42
        )

        .to(
          rightPanelRef.current,
          {
            xPercent: 102,
            rotationY: 12,
            duration: 0.95,
            ease: "power4.inOut",
          },
          1.42
        );
    },
    {
      scope: containerRef,
    }
  );

  return (
    <>
     <div
  ref={containerRef}
  className="preloader"
  aria-hidden="true"
  style={{
    position: "fixed",
    inset: 0,
    visibility: "hidden",
    pointerEvents: "none",
  }}
>
        <div
          ref={leftPanelRef}
          className="preloader-panel left-panel"
        />

        <div
          ref={rightPanelRef}
          className="preloader-panel right-panel"
        />

        <div
          ref={contentRef}
          className="preloader-content"
        >
          <svg
            ref={logoRef}
            className="preloader-logo"
            width="130"
            height="130"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g
              stroke="#D8C294"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M60 99 C45 86 28 80 8 83 V35 C28 33 46 40 60 55 Z" />

              <path d="M60 99 C75 86 92 80 112 83 V35 C92 33 74 40 60 55 Z" />

              <path d="M60 55 C48 35 35 26 20 23 V35" />

              <path d="M60 55 C72 35 85 26 100 23 V35" />

              <path d="M20 51 Q39 50 50 63" />

              <path d="M20 62 Q39 61 50 74" />

              <path d="M100 51 Q81 50 70 63" />

              <path d="M100 62 Q81 61 70 74" />

              <path d="M30 95 Q60 113 90 95" />

              <path d="M60 6 L67 17 L60 28 L53 17 Z" />
            </g>
          </svg>

          <div className="preloader-brand">
            <span
              ref={rightLineRef}
              className="brand-line right-line"
            />

            <span
              ref={titleRef}
              className="preloader-title"
            >
              ورق
            </span>

            <span
              ref={leftLineRef}
              className="brand-line left-line"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .preloader {
          position: fixed;
          inset: 0;

          width: 100%;
          height: 100%;

          display: grid;
          place-items: center;

          overflow: hidden;
          visibility: hidden;

          perspective: 1400px;

          z-index: var(--z-preloader, 1000);

          pointer-events: none;
        }

        .preloader-panel {
          position: absolute;
          top: 0;

          width: 50.2%;
          height: 100%;

          background-color: #641f32;

          backface-visibility: hidden;
          will-change: transform;
        }

        .left-panel {
          left: 0;
          transform-origin: left center;
        }

        .right-panel {
          right: 0;
          transform-origin: right center;
        }

        .preloader-content {
          position: relative;
          z-index: 2;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          gap: 4px;

          color: #f5f0e6;
        }

        .preloader-logo {
          display: block;

          width: clamp(85px, 9vw, 130px);
          height: auto;
        }

        .preloader-brand {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: clamp(16px, 3vw, 36px);
        }

        .preloader-title {
          display: inline-block;

          font-family: var(--font-urdu);
          font-size: clamp(3.5rem, 7vw, 6rem);
          font-weight: 400;

          line-height: 2.2;

          color: #f5f0e6;

          padding-inline: 8px;
        }

        .brand-line {
          display: block;

          width: clamp(50px, 9vw, 140px);
          height: 1px;

          background-color: #b49a65;
        }

        .right-line {
          transform-origin: left center;
        }

        .left-line {
          transform-origin: right center;
        }

        @media (max-width: 480px) {
          .preloader-logo {
            width: 80px;
          }

          .preloader-title {
            font-size: 3.5rem;
          }

          .brand-line {
            width: 55px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .preloader {
            display: none;
          }
        }

        @media print {
          .preloader {
            display: none;
          }
        }
      `}</style>
    </>
  );
}