"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  const isDisabled =
    pathname === "/reader" ||
    pathname.startsWith("/reader/") ||
    pathname === "/print" ||
    pathname.startsWith("/print/");

  useGSAP(
    () => {
      if (isDisabled) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",

        () => {
          // Initialize smooth scrolling

          const lenis = new Lenis({
            lerp: 0.12,

            smoothWheel: true,

            wheelMultiplier: 0.9,

            orientation: "vertical",

            gestureOrientation: "vertical",

            autoRaf: false,

            autoResize: true,

            anchors: true,

            syncTouch: false,

            infinite: false,

            prevent: (node) =>
              node.hasAttribute("data-lenis-prevent"),
          });

          // Synchronize Lenis with GSAP

          function updateScroll(time) {
            lenis.raf(time * 1000);
          }

          lenis.on("scroll", ScrollTrigger.update);

          gsap.ticker.add(updateScroll);

          // Refresh measurements after rendering

          let active = true;
          let frameId;

          function refreshLayout() {
            if (!active) {
              return;
            }

            cancelAnimationFrame(frameId);

            frameId = requestAnimationFrame(() => {
              if (!active) {
                return;
              }

              lenis.resize();

              ScrollTrigger.refresh();
            });
          }

          refreshLayout();

          // Recalculate after Urdu fonts load

          if (document.fonts) {
            document.fonts.ready.then(() => {
              if (active) {
                refreshLayout();
              }
            });
          }

          // Refresh when returning to the tab

          function handleVisibilityChange() {
            if (document.visibilityState === "visible") {
              refreshLayout();
            }
          }

          document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
          );

          // Cleanup

          return () => {
            active = false;

            cancelAnimationFrame(frameId);

            document.removeEventListener(
              "visibilitychange",
              handleVisibilityChange
            );

            gsap.ticker.remove(updateScroll);

            lenis.off("scroll", ScrollTrigger.update);

            lenis.destroy();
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

  return <>{children}</>;
}