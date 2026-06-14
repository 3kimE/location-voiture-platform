"use client";

import { useState } from "react";

type Media = { type: "image" | "video" | "youtube"; src: string };

function youtubeEmbed(url: string): string {
  const id = url.includes("youtu.be/")
    ? url.split("youtu.be/")[1].split(/[?&]/)[0]
    : new URLSearchParams(url.split("?")[1] || "").get("v") || "";
  return `https://www.youtube.com/embed/${id}`;
}

/** Car media gallery: large viewer + thumbnail strip. Supports images and video. */
export function CarGallery({ photos, video, alt }: { photos: string[]; video?: string; alt: string }) {
  const media: Media[] = [
    ...photos.map((src) => ({ type: "image" as const, src })),
    ...(video
      ? [{ type: /youtu\.?be/.test(video) ? ("youtube" as const) : ("video" as const), src: video }]
      : []),
  ];
  const [active, setActive] = useState(0);
  const current = media[active] ?? media[0];
  const poster = photos[0];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-800">
        {current.type === "image" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.src} alt={alt} className="h-full w-full object-cover" />
        )}
        {current.type === "video" && (
          <video src={current.src} poster={poster} controls playsInline className="h-full w-full bg-black object-cover" />
        )}
        {current.type === "youtube" && (
          <iframe
            src={youtubeEmbed(current.src)}
            title={alt}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>

      {media.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {media.map((m, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={m.type === "image" ? `Photo ${i + 1}` : "Vidéo"}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                i === active ? "border-brand-500" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.type === "image" ? m.src : poster} alt="" className="h-full w-full object-cover" />
              {m.type !== "image" && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
