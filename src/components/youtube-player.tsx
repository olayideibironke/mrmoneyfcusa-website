"use client";

import { useState } from "react";

type YouTubePlayerProps = {
  videoId: string;
  title: string;
};

export default function YouTubePlayer({ videoId, title }: YouTubePlayerProps) {
  const [play, setPlay] = useState(false);
  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;

  return (
    <div className="overflow-hidden border border-white/15 bg-[#181613]">
      <div className="relative aspect-video">
        {play ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="flex h-full w-full flex-col items-center justify-center gap-5 bg-[radial-gradient(circle_at_center,#363025,#151310)] px-5 text-center transition hover:bg-[#2d271e]"
            aria-label={`Play ${title} on YouTube`}
          >
            <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-full border border-[#bda786] text-3xl text-[#e5d2b4]">▶</span>
            <span className="max-w-md text-sm font-semibold tracking-[.05em] text-[#e6d6bb]">{title}</span>
            <span className="text-[10px] tracking-[.18em] text-[#bcb3a6]">PLAY VIDEO ON THIS PAGE</span>
          </button>
        )}
      </div>
      <p className="px-5 py-4 text-xs leading-6 text-[#bcb3a6]">
        YouTube playback is provided by the video owner. Playing loads YouTube content and may use cookies or collect viewing information. Some videos may not allow embedding.
      </p>
    </div>
  );
}
