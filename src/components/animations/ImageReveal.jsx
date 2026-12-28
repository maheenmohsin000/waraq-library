"use client";

import { useRef } from "react";
import Image from "next/image";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ImageReveal({
  src,
  alt,
  className = "",
  duration = 1.2,
  delay = 0,
  aspectRatio = "4 / 5",
  sizes = "(max-width: 768px) 100vw, 50vw",
  objectPosition = "center",
  quality = 70,
  loading = "lazy",
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const image = imageRef.current;

      if (!container || !image) return;

      const media = gsap.matchMedia();

      // Desktop animation only

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",

        () => {
          const bounds = container.getBoundingClientRect();

          // Keep initially visible images visible

          if (bounds.top < window.innerHeight) {
            return;
          }

          const timeline = gsap.timeline({
            delay,

            scrollTrigger: {
              trigger: container,
              start: "clamp(top 92%)",
              once: true,
            },
          });

          timeline
            .fromTo(
              container,
              {
                clipPath: "inset(100% 0% 0% 0%)",
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration,
                ease: "power3.inOut",
                clearProps: "clipPath",
              }
            )

            .fromTo(
              image,
              {
                scale: 1.12,
              },
              {
                scale: 1,
                duration: duration + 0.3,
                ease: "power3.out",
                clearProps: "transform",
              },
              0
            );
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      scope: containerRef,

      dependencies: [
        src,
        duration,
        delay,
        aspectRatio,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <>
      <div
        ref={containerRef}
        className={`image-reveal ${className}`}
        style={{ aspectRatio }}
      >
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          loading={loading}
          decoding="async"
          style={{
            objectFit: "cover",
            objectPosition,
          }}
        />
      </div>

      <style jsx>{`
        .image-reveal {
          position: relative;

          width: 100%;

          overflow: hidden;

          isolation: isolate;
        }

        @media (max-width: 1023px) {
          .image-reveal {
            clip-path: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .image-reveal {
            clip-path: none;
          }
        }

        @media print {
          .image-reveal {
            clip-path: none !important;
          }
        }
      `}</style>
    </>
  );
}