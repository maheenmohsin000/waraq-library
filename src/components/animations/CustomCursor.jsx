"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export default function CustomCursor() {
  const cursorRef = useRef(null);

  const pathname = usePathname();

  const isDisabled =
    pathname === "/reader" ||
    pathname.startsWith("/reader/") ||
    pathname === "/print" ||
    pathname.startsWith("/print/");

  useGSAP(
    () => {
      if (isDisabled || !cursorRef.current) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",

        () => {
          const cursor = cursorRef.current;

          let visible = false;
          let currentMode = "default";
          let hiddenForInput = false;

          // Initial cursor position

          gsap.set(cursor, {
            xPercent: -50,
            yPercent: -50,
            scale: 1,
            opacity: 0,
          });

          // Smooth mouse following

          const moveX = gsap.quickTo(cursor, "x", {
            duration: 0.22,
            ease: "power3.out",
          });

          const moveY = gsap.quickTo(cursor, "y", {
            duration: 0.22,
            ease: "power3.out",
          });

          // Show cursor

          function showCursor(event) {
            if (visible || hiddenForInput) {
              return;
            }

            visible = true;

            gsap.set(cursor, {
              x: event.clientX,
              y: event.clientY,
            });

            moveX(event.clientX, event.clientX);
            moveY(event.clientY, event.clientY);

            gsap.to(cursor, {
              opacity: 1,
              duration: 0.18,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Hide cursor

          function hideCursor() {
            if (!visible) {
              return;
            }

            visible = false;

            gsap.to(cursor, {
              opacity: 0,
              duration: 0.15,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          // Cursor movement

          function handlePointerMove(event) {
            if (
              event.pointerType !== "mouse" ||
              hiddenForInput
            ) {
              return;
            }

            showCursor(event);

            moveX(event.clientX);
            moveY(event.clientY);
          }

          // Cursor appearance

          function updateCursorMode(mode) {
            if (currentMode === mode) {
              return;
            }

            currentMode = mode;

            const settings = {
              default: {
                scale: 1,
                backgroundColor:
                  "rgba(180, 154, 101, 0)",
                borderColor:
                  "rgba(180, 154, 101, 0.95)",
              },

              interactive: {
                scale: 1.65,
                backgroundColor:
                  "rgba(180, 154, 101, 0.14)",
                borderColor:
                  "rgba(180, 154, 101, 1)",
              },

              book: {
                scale: 2,
                backgroundColor:
                  "rgba(180, 154, 101, 0.1)",
                borderColor:
                  "rgba(180, 154, 101, 0.85)",
              },
            };

            gsap.to(cursor, {
              ...settings[mode],
              duration: 0.3,
              ease: "power3.out",
              overwrite: "auto",
            });
          }

          // Detect interactive elements

          function handlePointerOver(event) {
            if (event.pointerType !== "mouse") {
              return;
            }

            const target = event.target;

            if (!(target instanceof Element)) {
              return;
            }

            const inputField = target.closest(
              "input, textarea, select, [contenteditable='true'], [data-cursor='hide']"
            );

            if (inputField) {
              hiddenForInput = true;

              hideCursor();

              return;
            }

            hiddenForInput = false;

            const bookCover = target.closest(
              "a img[src*='/images/books/'], [data-cursor='book']"
            );

            const interactive = target.closest(
              "a, button, summary, [role='button'], [data-cursor='hover']"
            );

            if (bookCover) {
              updateCursorMode("book");
            } else if (interactive) {
              updateCursorMode("interactive");
            } else {
              updateCursorMode("default");
            }
          }

          // Reset when leaving browser

          function handlePointerLeave() {
            hiddenForInput = false;

            hideCursor();

            updateCursorMode("default");
          }

          // Register events

          window.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
          );

          document.addEventListener(
            "pointerover",
            handlePointerOver,
            { passive: true }
          );

          document.documentElement.addEventListener(
            "pointerleave",
            handlePointerLeave
          );

          window.addEventListener(
            "blur",
            handlePointerLeave
          );

          // Cleanup

          return () => {
            window.removeEventListener(
              "pointermove",
              handlePointerMove
            );

            document.removeEventListener(
              "pointerover",
              handlePointerOver
            );

            document.documentElement.removeEventListener(
              "pointerleave",
              handlePointerLeave
            );

            window.removeEventListener(
              "blur",
              handlePointerLeave
            );

            gsap.killTweensOf(cursor);
          };
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      dependencies: [pathname, isDisabled],
      revertOnUpdate: true,
    }
  );

  if (isDisabled) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor"
        aria-hidden="true"
      />

      <style jsx>{`
        .custom-cursor {
          position: fixed;

          top: 0;
          left: 0;

          width: 32px;
          height: 32px;

          border: 1.5px solid
            rgba(180, 154, 101, 0.95);

          border-radius: 50%;

          background-color: transparent;

          pointer-events: none;

          opacity: 0;

          z-index: var(--z-cursor, 2000);

          will-change: transform, opacity;

          backface-visibility: hidden;
        }

        @media (max-width: 1023px),
          (hover: none),
          (pointer: coarse),
          (prefers-reduced-motion: reduce) {
          .custom-cursor {
            display: none;
          }
        }

        @media print {
          .custom-cursor {
            display: none;
          }
        }
      `}</style>
    </>
  );
}