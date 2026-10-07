"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function SinglesCarousel({
  singles,
  selectedId,
  latestId,
  onSelect,
}) {
  const scrollerRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const updateControls = () => {
      const startOffset = parseFloat(getComputedStyle(scroller).paddingLeft);

      setCanScrollPrev(scroller.scrollLeft > startOffset + 1);
      setCanScrollNext(
        scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1,
      );
    };

    updateControls();
    scroller.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    return () => {
      scroller.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, [singles.length]);

  if (!singles.length) return null;

  const move = (direction) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const distance = Math.max(scroller.clientWidth * 0.75, 220) * direction;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scroller.scrollBy({
      left: distance,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="pb-16 pt-12" aria-labelledby="singles-heading">
      <div className="mb-5">
        <div>
          <p className="mb-2 font-mono text-xs uppercase text-foreground-subtle">
            Browse the singles
          </p>
          <h3
            id="singles-heading"
            className="font-[var(--font-space-grotesk)] text-xl font-medium"
          >
            Choose a track
          </h3>
        </div>
      </div>
      <div className="relative">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Scroll singles left"
          disabled={!canScrollPrev}
          className="absolute -left-8 top-[6.25rem] z-10 hidden size-10 -translate-x-full -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30 md:grid"
        >
          <FaChevronLeft aria-hidden="true" className="text-xs" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Scroll singles right"
          disabled={!canScrollNext}
          className="absolute -right-8 top-[6.25rem] z-10 hidden size-10 translate-x-full -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30 md:grid"
        >
          <FaChevronRight aria-hidden="true" className="text-xs" />
        </button>
        <div className="-mx-4 px-4">
          <div
            ref={scrollerRef}
            className="scrollbar-hidden flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-4"
          >
            {singles.map((single) => {
              const selected = selectedId === single.id;
              const newest = latestId === single.id;

              return (
                <button
                  key={single.id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`Select ${single.name}${newest ? ", latest single" : ""}`}
                  onClick={() => onSelect(single)}
                  className={`group w-36 shrink-0 snap-start px-1 text-left sm:w-44 ${
                    selected ? "text-foreground" : "text-foreground-muted"
                  }`}
                >
                  <span
                    className={`relative mb-3 block aspect-square overflow-hidden bg-surface transition-transform duration-300 group-hover:-translate-y-1 ${selected ? "ring-2 ring-accent-secondary ring-offset-2 ring-offset-background" : ""}`}
                  >
                    {single.artwork.url ? (
                      <Image
                        src={single.artwork.url}
                        alt=""
                        fill
                        sizes="176px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="grid h-full place-items-center px-3 text-center text-xs text-foreground-subtle">
                        Artwork unavailable
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-sm font-medium">
                    {single.name}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase text-foreground-subtle">
                    {newest ? "Latest single" : single.year || "Single"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
