"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function TextReveal({
  children,
  className = "",
  delay = 0,
  duration = 1,
  distance = 32,
  as: Tag = "div",
}) {
  const elementRef = useRef(null);

  useGSAP(
    () => {
      const element = elementRef.current;

      if (!element) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",

        () => {
          // Keep initially visible content readable

          const bounds = element.getBoundingClientRect();

          if (bounds.top < window.innerHeight) {
            return;
          }

          // Desktop text reveal

          gsap.from(element, {
            y: distance,

            opacity: 0,

            duration,

            delay,

            ease: "power3.out",

            scrollTrigger: {
              trigger: element,
              start: "clamp(top 92%)",
              once: true,
            },

            clearProps: "transform,opacity",
          });
        }
      );

      return () => {
        media.revert();
      };
    },
    {
      dependencies: [
        delay,
        duration,
        distance,
        Tag,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <Tag
      ref={elementRef}
      className={className}
    >
      {children}
    </Tag>
  );
}