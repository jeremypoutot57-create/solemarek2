"use client";

// Cookieless event layer (~1 KB). Server components stay JS-free: they only
// carry data-track / data-track-view attributes; this single listener does the rest.
// Wire a provider (e.g. Plausible) by exposing window.plausible — see README.

import { useEffect } from "react";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

export function track(event: string, props?: Record<string, string>) {
  if (typeof window !== "undefined") window.plausible?.(event, props ? { props } : undefined);
}

export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el?.dataset.track) {
        track(el.dataset.track, el.dataset.trackProp ? { where: el.dataset.trackProp } : undefined);
      }
    };
    document.addEventListener("click", onClick);

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            const el = en.target as HTMLElement;
            if (el.dataset.trackView) track(el.dataset.trackView);
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll<HTMLElement>("[data-track-view]").forEach((el) => io.observe(el));

    return () => {
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, []);
  return null;
}
