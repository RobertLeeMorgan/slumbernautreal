import assert from "node:assert/strict";
import test from "node:test";
import {
  compareReleaseDates,
  deduplicateReleases,
  normalizeRelease,
} from "./normalizeSpotify.mjs";

function release(overrides = {}) {
  return {
    id: "release-id",
    name: "Night Drift",
    release_date: "2025-04-01",
    total_tracks: 1,
    uri: "spotify:album:release-id",
    images: [{ url: "https://image.test/art.jpg", width: 640, height: 640 }],
    external_urls: { spotify: "https://open.spotify.com/album/release-id" },
    ...overrides,
  };
}

test("normalizes a single and prefers its primary track URI", () => {
  const normalized = normalizeRelease(release(), [
    {
      id: "track-id",
      name: "Night Drift",
      uri: "spotify:track:track-id",
      durationMs: 180000,
    },
  ]);

  assert.equal(normalized.type, "single");
  assert.equal(normalized.playbackUri, "spotify:track:track-id");
  assert.equal(normalized.year, "2025");
  assert.equal(normalized.artwork.width, 640);
});

test("keeps Spotify single groups classified as singles when they have two tracks", () => {
  const normalized = normalizeRelease(
    release({ album_group: "single", total_tracks: 2 }),
    [
      { id: "track-one", uri: "spotify:track:one", durationMs: 180000 },
      { id: "track-two", uri: "spotify:track:two", durationMs: 180000 },
    ],
  );

  assert.equal(normalized.type, "single");
  assert.equal(normalized.playbackUri, "spotify:track:one");
});

test("classifies short multi-track releases as EPs and longer releases as albums", () => {
  const tracks = Array.from({ length: 4 }, (_, index) => ({
    id: `track-${index}`,
    durationMs: 180000,
  }));
  const ep = normalizeRelease(release({ total_tracks: 4 }), tracks);
  const album = normalizeRelease(release({ total_tracks: 4 }), [
    ...tracks,
    { id: "long-track", durationMs: 1900000 },
  ]);

  assert.equal(ep.type, "ep");
  assert.equal(album.type, "album");
  assert.equal(ep.playbackUri, "spotify:album:release-id");
});

test("deduplicates alternate entries without merging different release dates", () => {
  const releases = [
    release(),
    release({ id: "alternate-id", name: " Night   Drift " }),
    release({ id: "later-id", release_date: "2025-05-01" }),
  ];

  assert.deepEqual(
    deduplicateReleases(releases).map(({ id }) => id),
    ["release-id", "later-id"],
  );
});

test("sorts newest first and leaves invalid dates last", () => {
  const releases = [
    { releaseDate: "not-a-date" },
    { releaseDate: "2024" },
    { releaseDate: "2025-01-01" },
  ];

  releases.sort(compareReleaseDates);
  assert.deepEqual(
    releases.map(({ releaseDate }) => releaseDate),
    ["2025-01-01", "2024", "not-a-date"],
  );
});
