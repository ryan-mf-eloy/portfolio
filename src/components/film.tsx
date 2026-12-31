"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ProjectFilm } from "@/data/projects";

/**
 * A silent loop that hangs from the top of its door. It loads and plays only
 * while the door is open, and with reduced motion it waits for the button.
 */
export function Film({ film, href, active }: { film: ProjectFilm; href: string; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Browsers may refuse, to save battery for example. The button remains.
      video.play().catch(() => undefined);
    }
    return () => video.pause();
  }, [active]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  return (
    <div className="film">
      <a className="film-frame" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
        <video
          ref={videoRef}
          src={film.src}
          poster={film.poster.src}
          width={film.poster.width}
          height={film.poster.height}
          aria-label={film.alt}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </a>
      <button
        type="button"
        className="film-toggle"
        onClick={toggle}
        aria-label={playing ? "Pause the film" : "Play the film"}
      >
        {playing ? (
          <Pause aria-hidden size={18} fill="currentColor" strokeWidth={0} />
        ) : (
          <Play aria-hidden size={18} fill="currentColor" strokeWidth={0} />
        )}
      </button>
    </div>
  );
}
