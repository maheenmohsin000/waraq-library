"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import "lenis/dist/lenis.css";

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (
      pathname.startsWith("/reader/") ||
      pathname === "/print"
    ) {
      return;
    }

    const media = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    let cleanup;
    let generation = 0;

    async function initialize() {
      const current = ++generation;

      cleanup?.();
      cleanup = undefined;

      if (!media.matches) return;

      try {
        const [
          { default: Lenis },
          { default: gsap },
          { ScrollTrigger },
        ] = await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

        if (
          current !== generation ||
          !media.matches
        ) {
          return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 0.9,
          orientation: "vertical",
          gestureOrientation: "vertical",
          autoRaf: false,
          anchors: true,
          syncTouch: false,
          infinite: false,

          prevent: (node) =>
            node.hasAttribute("data-lenis-prevent"),
        });

        function updateScroll(time) {
          lenis.raf(time * 1000);
        }

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add(updateScroll);

        let frameId;

        function refreshLayout() {
          cancelAnimationFrame(frameId);

          frameId = requestAnimationFrame(() => {
            if (current !== generation) return;

            lenis.resize();
            ScrollTrigger.refresh();
          });
        }

        function handleVisibilityChange() {
          if (document.visibilityState === "visible") {
            refreshLayout();
          }
        }

        document.addEventListener(
          "visibilitychange",
          handleVisibilityChange
        );

        if (document.fonts) {
          document.fonts.ready.then(() => {
            if (current === generation) {
              refreshLayout();
            }
          });
        } else {
          refreshLayout();
        }

        cleanup = () => {
          cancelAnimationFrame(frameId);

          document.removeEventListener(
            "visibilitychange",
            handleVisibilityChange
          );

          gsap.ticker.remove(updateScroll);

          lenis.off("scroll", ScrollTrigger.update);

          lenis.destroy();
        };
      } catch (error) {
        console.warn(
          "Smooth scrolling unavailable",
          error
        );
      }
    }

    initialize();

    media.addEventListener("change", initialize);

    return () => {
      generation++;

      media.removeEventListener("change", initialize);

      cleanup?.();
    };
  }, [pathname]);

  return <>{children}</>;
}