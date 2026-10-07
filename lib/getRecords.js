import "server-only";

import { cache } from "react";
import { spotifyGet } from "./spotify";
import {
  compareReleaseDates,
  deduplicateReleases,
  normalizeRelease,
} from "./normalizeSpotify.mjs";

const EMPTY_CATALOG = {
  available: false,
  singles: [],
  albums: [],
  latestRelease: null,
};

async function getArtistReleases(artistId) {
  const releases = [];
  let next = `/artists/${encodeURIComponent(artistId)}/albums?include_groups=album,single&limit=50`;

  while (next) {
    const page = await spotifyGet(next);
    releases.push(...(page.items ?? []));
    next = page.next;
  }

  return deduplicateReleases(releases);
}

async function getAlbumTracks(albumId) {
  const tracks = [];
  let next = `/albums/${encodeURIComponent(albumId)}/tracks?limit=50`;

  while (next) {
    const page = await spotifyGet(next);
    tracks.push(...(page.items ?? []));
    next = page.next;
  }

  return tracks.map((track) => ({
    id: track.id,
    name: track.name,
    trackNumber: track.track_number,
    durationMs: track.duration_ms,
    uri: track.uri,
    spotifyUrl: track.external_urls?.spotify ?? "",
  }));
}

async function mapInBatches(items, batchSize, mapper) {
  const results = [];

  for (let index = 0; index < items.length; index += batchSize) {
    const batch = items.slice(index, index + batchSize);
    results.push(...(await Promise.all(batch.map(mapper))));
  }

  return results;
}

export const getRecords = cache(async () => {
  const artistId = process.env.NEXT_PUBLIC_SPOTIFY_ARTIST_ID;

  if (!artistId) {
    console.error("Spotify artist ID is not configured.");
    return EMPTY_CATALOG;
  }

  try {
    const releases = await getArtistReleases(artistId);
    const normalized = await mapInBatches(releases, 5, async (release) => {
      let tracks = [];

      try {
        tracks = await getAlbumTracks(release.id);
      } catch (error) {
        console.error(
          `Could not load Spotify tracks for release ${release.id}:`,
          error,
        );
      }

      return normalizeRelease(release, tracks);
    });

    normalized.sort(compareReleaseDates);

    return {
      available: true,
      singles: normalized.filter((release) => release.type === "single"),
      albums: normalized.filter((release) => release.type !== "single"),
      latestRelease: normalized[0] ?? null,
    };
  } catch (error) {
    console.error("Failed to fetch Spotify catalogue:", error);
    return EMPTY_CATALOG;
  }
});
