"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaSpotify } from "react-icons/fa";
import Container from "./ui/Container";

function formatDuration(durationMs) {
  const totalSeconds = Math.floor((durationMs ?? 0) / 1000);
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

export default function Albums({ albums, available }) {
  const [selectedAlbum, setSelectedAlbum] = useState(albums[0] ?? null);
  const previousAlbumIdRef = useRef(albums[0]?.id ?? null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setSelectedAlbum(albums[0] ?? null);
  }, [albums]);

  useEffect(() => {
    if (!selectedAlbum || previousAlbumIdRef.current === selectedAlbum.id) {
      return undefined;
    }

    previousAlbumIdRef.current = selectedAlbum.id;
    setIsTransitioning(true);
    const timeout = window.setTimeout(() => setIsTransitioning(false), 320);
    return () => window.clearTimeout(timeout);
  }, [selectedAlbum]);

  return (
    <section
      id="albums"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
      aria-labelledby="albums-heading"
    >
      <Container>
        <p className="mb-3 font-mono text-xs uppercase text-accent-tertiary">
          The catalogue
        </p>
        <h2
          id="albums-heading"
          className="mb-9 font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl"
        >
          Albums &amp; EPs
        </h2>
        {!selectedAlbum ? (
          <p
            className="border-y border-border py-8 text-foreground-muted"
            role="status"
          >
            {available
              ? "No albums or EPs are listed yet."
              : "The album catalogue is temporarily unavailable."}
          </p>
        ) : (
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-[minmax(18rem,0.9fr)_minmax(24rem,1.1fr)]">
            {/* LEFT COLUMN — wrapper disappears on mobile */}
            <div className="contents md:flex md:min-w-0 md:flex-col md:gap-4">
              {/* Artwork */}
              <div
                className={`relative order-2 md:order-1 aspect-square w-full max-w-xl overflow-hidden bg-surface ${
                  isTransitioning ? "release-transition" : ""
                }`}
              >
                {selectedAlbum.artwork.url ? (
                  <Image
                    src={selectedAlbum.artwork.url}
                    alt={`${selectedAlbum.name} cover artwork`}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-sm text-foreground-subtle">
                    Artwork unavailable
                  </div>
                )}
              </div>

              {/* Selectors */}
              <div
                className="scrollbar-hidden -mx-3 order-1 md:order-2 flex gap-3 overflow-x-auto overscroll-x-contain px-3 py-3 md:mx-0 md:px-3"
                aria-label="Choose an album or EP"
              >
                {albums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    aria-pressed={album.id === selectedAlbum.id}
                    aria-label={`View ${album.name}`}
                    onClick={() => setSelectedAlbum(album)}
                    className={`group w-20 shrink-0 text-left transition-opacity sm:w-24 ${
                      album.id === selectedAlbum.id
                        ? "opacity-100"
                        : "opacity-55 hover:opacity-85"
                    }`}
                  >
                    <span
                      className={`relative mb-2 block aspect-square overflow-hidden bg-surface ${
                        album.id === selectedAlbum.id
                          ? "ring-2 ring-accent-secondary ring-offset-2 ring-offset-background"
                          : ""
                      }`}
                    >
                      {album.artwork.url && (
                        <Image
                          src={album.artwork.url}
                          alt=""
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      )}
                    </span>

                    <span className="block truncate text-xs text-foreground-muted">
                      {album.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN — Album details */}
            <div
              className={`order-3 min-w-0 md:order-none ${
                isTransitioning ? "release-transition" : ""
              }`}
            >
              <p className="mb-3 font-mono text-xs uppercase text-accent-secondary">
                {selectedAlbum.type === "ep" ? "EP" : "Album"} /{" "}
                {selectedAlbum.year || "Date unavailable"}
              </p>

              <h3 className="font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl">
                {selectedAlbum.name}
              </h3>

              <ol className="mt-6 divide-y divide-border border-y border-border">
                {selectedAlbum.tracks.map((track) => (
                  <li
                    key={track.id}
                    className="flex min-h-12 items-center gap-4 py-2 text-sm"
                  >
                    <span className="w-6 shrink-0 font-mono text-xs text-foreground-subtle">
                      {String(track.trackNumber).padStart(2, "0")}
                    </span>

                    {track.spotifyUrl ? (
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="min-w-0 flex-1 truncate text-foreground-muted transition-colors hover:text-foreground"
                      >
                        {track.name}
                      </a>
                    ) : (
                      <span className="min-w-0 flex-1 truncate text-foreground-muted">
                        {track.name}
                      </span>
                    )}

                    <span className="shrink-0 font-mono text-xs text-foreground-subtle">
                      {formatDuration(track.durationMs)}
                    </span>
                  </li>
                ))}

                {!selectedAlbum.tracks.length && (
                  <li className="py-4 text-sm text-foreground-muted">
                    Track listing unavailable.
                  </li>
                )}
              </ol>

              <a
                href={selectedAlbum.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-5 text-sm transition-colors hover:border-spotify hover:text-spotify"
              >
                <FaSpotify aria-hidden="true" />
                Listen on Spotify
              </a>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
