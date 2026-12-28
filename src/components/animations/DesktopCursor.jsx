"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const CustomCursor = dynamic(
  () => import("./CustomCursor"),
  { ssr: false }
);

const query =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(callback) {
  const media = window.matchMedia(query);

  media.addEventListener("change", callback);

  return () => {
    media.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

function getServerSnapshot() {
  return false;
}

export default function DesktopCursor() {
  const enabled = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return enabled ? <CustomCursor /> : null;
}