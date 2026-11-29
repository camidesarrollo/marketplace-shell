"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Icon } from "./Icon";

export interface CarouselProps {
  children: ReactNode;
  /** Diapositivas visibles por breakpoint */
  perView?: { base?: 1 | 2; sm?: 1 | 2 | 3; lg?: 1 | 2 | 3 | 4 };
  /** Avance automático en ms (se pausa en hover/foco) */
  autoPlay?: number;
  loop?: boolean;
  showArrows?: boolean;
  showDots?: boolean;
  "aria-label"?: string;
  className?: string;
}

const baseView = { 1: "basis-full", 2: "basis-[calc((100%-1rem)/2)]" };
const smView = { 1: "sm:basis-full", 2: "sm:basis-[calc((100%-1.5rem)/2)]", 3: "sm:basis-[calc((100%-3rem)/3)]" };
const lgView = {
  1: "lg:basis-full",
  2: "lg:basis-[calc((100%-1.5rem)/2)]",
  3: "lg:basis-[calc((100%-3rem)/3)]",
  4: "lg:basis-[calc((100%-4.5rem)/4)]",
};

/** Carrusel con scroll-snap nativo, flechas, indicadores y autoplay opcional. */
export function Carousel({
  children,
  perView = { base: 1 },
  autoPlay,
  loop = false,
  showArrows = true,
  showDots = true,
  "aria-label": ariaLabel = "Carrusel",
  className,
}: Readonly<CarouselProps>) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  const scrollToIndex = useCallback((i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const items = Array.from(track.children) as HTMLElement[];
    const left = track.scrollLeft;
    let nearest = 0;
    let min = Infinity;
    items.forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - track.offsetLeft - left);
      if (d < min) {
        min = d;
        nearest = i;
      }
    });
    setIndex(nearest);
    setEdges({ start: left <= 2, end: left + track.clientWidth >= track.scrollWidth - 2 });
  };

  const step = useCallback(
    (dir: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      const atStart = track.scrollLeft <= 2;
      if (dir === 1 && atEnd) return loop ? scrollToIndex(0) : undefined;
      if (dir === -1 && atStart) return loop ? scrollToIndex(slides.length - 1) : undefined;
      scrollToIndex(Math.min(slides.length - 1, Math.max(0, index + dir)));
    },
    [index, loop, scrollToIndex, slides.length],
  );

  useEffect(() => {
    if (!autoPlay || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => step(1), autoPlay);
    return () => clearInterval(t);
  }, [autoPlay, paused, step]);

  const arrowClass =
    "absolute top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full " +
    "bg-surface-container-lowest/95 text-on-surface shadow-level-2 backdrop-blur transition-all " +
    "hover:scale-105 focus-visible:outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-0";

  return (
    <section
      aria-roledescription="carrusel"
      aria-label={ariaLabel}
      className={cn("relative", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth sm:gap-gutter"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${slides.length}`}
            className={cn(
              "shrink-0 grow-0 snap-start",
              baseView[perView.base ?? 1],
              perView.sm && smView[perView.sm],
              perView.lg && lgView[perView.lg],
            )}
          >
            {slide}
          </div>
        ))}
      </div>

      {showArrows && slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => step(-1)}
            disabled={!loop && edges.start}
            className={cn(arrowClass, "left-2 sm:-left-5")}
          >
            <Icon name="chevron_left" size="lg" />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => step(1)}
            disabled={!loop && edges.end}
            className={cn(arrowClass, "right-2 sm:-right-5")}
          >
            <Icon name="chevron_right" size="lg" />
          </button>
        </>
      )}

      {showDots && slides.length > 1 && (
        <div className="mt-4 flex justify-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir a la diapositiva ${i + 1}`}
              aria-current={i === index || undefined}
              onClick={() => scrollToIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-6 bg-primary-container" : "w-2 bg-surface-container-highest hover:bg-outline-variant",
              )}
            />
          ))}
        </div>
      )}
    </section>
  );
}
