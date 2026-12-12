import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaSpotify } from "react-icons/fa";
import SpotifyEmbed from "./SpotifyEmbed";

export default function FeaturedRelease({ release, isLatest }) {
  const previousReleaseIdRef = useRef(release.id);
  const [transitionedReleaseId, setTransitionedReleaseId] = useState(null);

  useEffect(() => {
    if (previousReleaseIdRef.current === release.id) return undefined;
    previousReleaseIdRef.current = release.id;
    setTransitionedReleaseId(release.id);
    return undefined;
  }, [release.id]);

  const isTransitioning = transitionedReleaseId === release.id;

  return (
    <article className="grid items-center gap-8 border-t border-border py-7 md:grid-cols-[minmax(15rem,0.9fr)_minmax(20rem,1.1fr)] md:gap-12 md:py-9">
      <div
        key={`artwork-${release.id}`}
        className={`relative aspect-square w-full max-w-xl overflow-hidden bg-surface ${isTransitioning ? "release-transition" : ""}`}
      >
        {release.artwork.url ? (
          <Image
            src={release.artwork.url}
            alt={`${release.name} cover artwork`}
            fill
            sizes="(max-width: 768px) 100vw, 44vw"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center text-sm text-foreground-subtle"
            role="img"
            aria-label={`${release.name} artwork unavailable`}
          >
            Artwork unavailable
          </div>
        )}
      </div>
      <div className="min-w-0">
        <div
          key={`details-${release.id}`}
          className={isTransitioning ? "release-transition" : ""}
        >
          <p className="mb-3 font-mono text-xs uppercase text-accent-secondary">
            {isLatest ? "Latest release" : "Selected release"}
          </p>
          <h3 className="font-[var(--font-space-grotesk)] text-3xl font-medium leading-tight sm:text-4xl">
            {release.name}
          </h3>
          <p className="mt-2 text-sm text-foreground-muted">
            {release.year || "Release date unavailable"}{" "}
            <span aria-hidden="true">/</span>{" "}
            {release.type === "ep"
              ? "EP"
              : release.type === "album"
                ? "Album"
                : "Single"}
          </p>
        </div>
        <div className="mt-6">
          <SpotifyEmbed
            playbackUri={release.playbackUri}
            releaseName={release.name}
          />
        </div>
        <a
          href={release.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-spotify transition-colors hover:text-foreground"
        >
          <FaSpotify aria-hidden="true" /> Open in Spotify
        </a>
      </div>
    </article>
  );
}
