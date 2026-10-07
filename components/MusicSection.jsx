"use client";

import { useEffect, useState } from "react";
import Albums from "./Albums";
import FeaturedRelease from "./FeaturedRelease";
import SinglesCarousel from "./SinglesCarousel";
import Container from "./ui/Container";

export default function MusicSection({ catalog }) {
  const [selectedRelease, setSelectedRelease] = useState(catalog.latestRelease);

  useEffect(() => {
    setSelectedRelease(catalog.latestRelease);
  }, [catalog.latestRelease]);

  const isLatest = selectedRelease?.id === catalog.latestRelease?.id;

  return (
    <div className="ambient-field">
      <section
        id="music"
        className="scroll-mt-20 pb-8 pt-20 sm:pt-28"
        aria-labelledby="music-heading"
      >
        <Container>
          <p className="mb-3 font-mono text-xs uppercase text-accent-tertiary">
            Music
          </p>
          <h2
            id="music-heading"
            className="mb-10 font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl"
          >
            Find your way in
          </h2>
          {selectedRelease ? (
            <FeaturedRelease release={selectedRelease} isLatest={isLatest} />
          ) : (
            <div
              className="border-y border-border py-10 text-foreground-muted"
              role="status"
            >
              {catalog.available
                ? "No releases are available yet."
                : "The music catalogue is temporarily unavailable."}
            </div>
          )}
          <SinglesCarousel
            singles={catalog.singles}
            selectedId={selectedRelease?.id}
            latestId={catalog.singles[0]?.id}
            onSelect={setSelectedRelease}
          />
        </Container>
      </section>
      <Albums albums={catalog.albums} available={catalog.available} />
    </div>
  );
}
