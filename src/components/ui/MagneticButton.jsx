"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";

gsap.registerPlugin(useGSAP);

export default function MagneticButton({
  children,
  href,
  className = "",
  strength = 0.18,
  type = "button",
  ...props
}) {
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);

  const isDisabled =
    Boolean(props.disabled) ||
    props["aria-disabled"] === true ||
    props["aria-disabled"] === "true";

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const button = buttonRef.current;

      if (!wrapper || !button || isDisabled) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",

        () => {
          // Smooth horizontal movement

          const moveX = gsap.quickTo(button, "x", {
            duration: 0.3,
            ease: "power3.out",
          });

          // Smooth vertical movement

          const moveY = gsap.quickTo(button, "y", {
            duration: 0.3,
            ease: "power3.out",
          });

          // Magnetic movement

          function handlePointerMove(event) {
            if (
              event.pointerType !== "mouse" ||
              button.disabled ||
              button.matches(":focus-visible")
            ) {
              return;
            }

            const bounds =
              wrapper.getBoundingClientRect();

            const centerX =
              bounds.left + bounds.width / 2;

            const centerY =
              bounds.top + bounds.height / 2;

            const distanceX =
              event.clientX - centerX;

            const distanceY =
              event.clientY - centerY;

            const targetX = gsap.utils.clamp(
              -10,
              10,
              distanceX * strength
            );

            const targetY = gsap.utils.clamp(
              -6,
              6,
              distanceY * strength
            );

            moveX(targetX);
            moveY(targetY);
          }

          // Return to original position

          function resetPosition() {
            moveX(0);
            moveY(0);
          }

          // Register events

          wrapper.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
          );

          wrapper.addEventListener(
            "pointerleave",
            resetPosition
          );

          wrapper.addEventListener(
            "pointercancel",
            resetPosition
          );

          button.addEventListener(
            "focus",
            resetPosition
          );

          window.addEventListener(
            "blur",
            resetPosition
          );

          // Cleanup

          return () => {
            wrapper.removeEventListener(
              "pointermove",
              handlePointerMove
            );

            wrapper.removeEventListener(
              "pointerleave",
              resetPosition
            );

            wrapper.removeEventListener(
              "pointercancel",
              resetPosition
            );

            button.removeEventListener(
              "focus",
              resetPosition
            );

            window.removeEventListener(
              "blur",
              resetPosition
            );

            moveX.tween.kill();
            moveY.tween.kill();
          };
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      dependencies: [
        strength,
        href,
        isDisabled,
      ],

      revertOnUpdate: true,
    }
  );

  const buttonClasses =
    `btn magnetic-button ${className}`.trim();

  return (
    <>
      <span
        ref={wrapperRef}
        className="magnetic-wrapper"
      >
        {href ? (
          <Link
            {...props}
            ref={buttonRef}
            href={href}
            className={buttonClasses}
            aria-disabled={isDisabled || undefined}
            tabIndex={isDisabled ? -1 : props.tabIndex}
            onClick={(event) => {
              if (isDisabled) {
                event.preventDefault();
                return;
              }

              props.onClick?.(event);
            }}
          >
            {children}
          </Link>
        ) : (
          <button
            {...props}
            ref={buttonRef}
            type={type}
            disabled={isDisabled}
            className={buttonClasses}
          >
            {children}
          </button>
        )}
      </span>

      <style jsx>{`
        .magnetic-wrapper {
          position: relative;

          display: inline-flex;
          align-items: center;
          justify-content: center;

          max-width: 100%;

          vertical-align: middle;
        }

        .magnetic-wrapper :global(.magnetic-button) {
          position: relative;

          scale: 1;

          transition:
            background-color 0.3s ease,
            color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            scale 0.2s ease;

          -webkit-tap-highlight-color: transparent;
        }

        .magnetic-wrapper
          :global(.magnetic-button:hover) {
          transform: none;
        }

        .magnetic-wrapper
          :global(
            .magnetic-button:not(:disabled):not(
                [aria-disabled="true"]
              ):active
          ) {
          scale: 0.97;
        }

        .magnetic-wrapper
          :global(.magnetic-button:focus-visible) {
          outline: 2px solid var(--color-gold);
          outline-offset: 5px;
        }

        .magnetic-wrapper
          :global(.magnetic-button:disabled),
        .magnetic-wrapper
          :global(.magnetic-button[aria-disabled="true"]) {
          opacity: 0.5;
          cursor: not-allowed;
          scale: 1;
        }

        @media (prefers-reduced-motion: reduce) {
          .magnetic-wrapper
            :global(.magnetic-button) {
            transition: none;
            scale: 1 !important;
          }
        }
      `}</style>
    </>
  );
}