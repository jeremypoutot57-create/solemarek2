"use client";

import { useState } from "react";
import { track } from "./Analytics";

// The iframe — the heaviest asset of the v1 site — loads only on intent.
export default function VideoFacade({ url, poster }: { url: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden rounded-card border border-ink-100">
        <iframe
          src={url}
          className="h-full w-full"
          allow="autoplay; fullscreen"
          title="Solémarek en 30 secondes"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => { setPlaying(true); track("video_play"); }}
      className="group relative block aspect-video w-full overflow-hidden rounded-card border border-ink-100 bg-ink-50"
      aria-label="Lire la vidéo de présentation"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="h-full w-full object-cover" loading="lazy" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full border border-ink-900 bg-accent-400 text-ink-900 transition-colors duration-150 group-hover:bg-accent-300">
          ▶
        </span>
      </span>
    </button>
  );
}
