"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Preloader from "@/components/animations/Preloader";

gsap.registerPlugin(useGSAP);

export default function Template({ children }) {
  const pathname = usePathname();

  const curtainRef = useRef(null);
  const lineRef = useRef(null);

  const isHomePage = pathname === "/";

  const isDisabled =
    pathname === "/reader" ||
    pathname.startsWith("/reader/") ||
    pathname === "/print" ||
    pathname.startsWith("/print/");

  useGSAP(
    () => {
      if (
        isHomePage ||
        isDisabled ||
        !curtainRef.current ||
        !lineRef.current
      ) {
        return;
      }

      const curtain = curtainRef.current;
      const line = lineRef.current;

      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduceMotion:
            "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { mobile, reduceMotion } =
            context.conditions;

          if (reduceMotion) {
            gsap.set(curtain, {
              autoAlpha: 0,
            });

            return;
          }

          const timeline = gsap.timeline({
            defaults: {
              ease: "power3.inOut",
            },

            onComplete: () => {
              gsap.set(curtain, {
                autoAlpha: 0,
                willChange: "auto",
              });
            },
          });

          timeline
            .set(curtain, {
              autoAlpha: 1,
              scaleX: 1,
              transformOrigin: "left center",
              willChange: "transform",
            })

            .fromTo(
              line,
              {
                scaleY: 0,
                opacity: 0,
              },
              {
                scaleY: 1,
                opacity: 1,
                duration: mobile ? 0.12 : 0.18,
                ease: "power2.out",
                transformOrigin: "center",
              }
            )

            .to(
              curtain,
              {
                scaleX: 0,
                duration: mobile ? 0.32 : 0.48,
                ease: "power4.inOut",
              },
              "-=0.06"
            )

            .to(
              line,
              {
                opacity: 0,
                duration: 0.12,
              },
              "-=0.12"
            );
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      dependencies: [
        pathname,
        isHomePage,
        isDisabled,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <>
      {/* Homepage Preloader */}

      {isHomePage && <Preloader />}

      {/* Page Transition */}

      {!isHomePage && !isDisabled && (
        <div
          ref={curtainRef}
          className="page-transition"
          aria-hidden="true"
        >
          <div
            ref={lineRef}
            className="transition-line"
          />
        </div>
      )}

      {/* Page Content */}

      {children}

      <style jsx>{`
        .page-transition {
          position: fixed;
          inset: 0;

          width: 100%;
          height: 100%;

          background: linear-gradient(
            110deg,
            #42131f 0%,
            #641f32 55%,
            #501827 100%
          );

          z-index: 900;

          visibility: hidden;
          opacity: 0;

          pointer-events: none;

          transform-origin: left center;
        }

        .transition-line {
          position: absolute;
          top: 0;
          right: 0;

          width: 3px;
          height: 100%;

          background: linear-gradient(
            180deg,
            #b49a65,
            #ead7ab,
            #b49a65
          );

          transform-origin: center;
        }

        @media (max-width: 767px) {
          .transition-line {
            width: 2px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .page-transition {
            display: none;
          }
        }

        @media print {
          .page-transition {
            display: none;
          }
        }
      `}</style>
    </>
  );
}