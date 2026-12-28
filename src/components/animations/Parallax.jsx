"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Parallax({
  children,
  className = "",
  speed = 6,
}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const content = contentRef.current;

      if (!container || !content) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",

        () => {
          // Limit parallax intensity

          const movement = gsap.utils.clamp(
            -12,
            12,
            speed
          );

          if (movement === 0) {
            return;
          }

          // Create smooth parallax animation

          gsap.fromTo(
            content,

            {
              yPercent: -movement,
            },

            {
              yPercent: movement,

              ease: "none",

              scrollTrigger: {
                trigger: container,

                start: "top bottom",

                end: "bottom top",

                scrub: 0.65,

                invalidateOnRefresh: true,
              },
            }
          );
        }
      );

      // Cleanup animations

      return () => {
        media.revert();
      };
    },
    {
      dependencies: [speed],

      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={`parallax-container ${className}`}
    >
      <div
        ref={contentRef}
        className="parallax-content"
      >
        {children}
      </div>

      <style jsx>{`
        .parallax-container {
          position: relative;
          width: 100%;
        }

        .parallax-content {
          position: relative;
          width: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .parallax-content {
            transform: none !important;
          }
        }

        @media print {
          .parallax-content {
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}