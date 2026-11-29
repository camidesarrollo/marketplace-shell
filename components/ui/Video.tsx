"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface VideoProps {
  /** URL de archivo de video (mp4/webm) o URL embebible (YouTube/Vimeo) */
  src: string;
  /** Imagen de portada */
  poster?: string;
  title: string;
  /** Leyenda bajo el video */
  caption?: ReactNode;
  /** Duración visible en la portada (ej. "2:45") */
  duration?: string;
  ratio?: "16/9" | "4/3" | "1/1" | "9/16";
  /** Video decorativo en bucle, silenciado y sin controles */
  ambient?: boolean;
  className?: string;
}

const ratioClasses = { "16/9": "aspect-video", "4/3": "aspect-[4/3]", "1/1": "aspect-square", "9/16": "aspect-[9/16]" };

function toEmbedUrl(src: string): string | null {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

/** Reproductor con portada y botón de reproducción; carga el video sólo al reproducir. */
export function Video({
  src,
  poster,
  title,
  caption,
  duration,
  ratio = "16/9",
  ambient = false,
  className,
}: Readonly<VideoProps>) {
  const [playing, setPlaying] = useState(ambient);
  const videoRef = useRef<HTMLVideoElement>(null);
  const embed = toEmbedUrl(src);

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => undefined));
  };

  return (
    <figure className={cn("w-full", className)}>
      <div
        className={cn(
          "group relative w-full overflow-hidden rounded-media bg-inverse-surface shadow-level-1",
          ratioClasses[ratio],
        )}
      >
        {playing ? (
          embed ? (
            <iframe
              src={embed}
              title={title}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              title={title}
              className="absolute inset-0 h-full w-full object-cover"
              controls={!ambient}
              autoPlay
              playsInline
              muted={ambient}
              loop={ambient}
              aria-hidden={ambient || undefined}
            />
          )
        ) : (
          <button
            type="button"
            onClick={play}
            aria-label={`Reproducir video: ${title}`}
            className="absolute inset-0 h-full w-full focus-visible:outline-none"
          >
            {poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )}
            <span className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface-container-lowest/95 text-primary-container shadow-level-3 backdrop-blur transition-transform duration-200 group-hover:scale-110 group-focus-visible:shadow-focus">
              <Icon name="play_arrow" size="xl" filled />
            </span>
            <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 text-left">
              <span className="truncate text-label-md font-bold text-white">{title}</span>
              {duration && (
                <span className="shrink-0 rounded-full bg-primary-container/90 px-2.5 py-1 text-label-sm text-white backdrop-blur">
                  {duration}
                </span>
              )}
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-body-sm text-on-surface-variant">{caption}</figcaption>}
    </figure>
  );
}
