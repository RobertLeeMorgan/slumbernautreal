export function deduplicateReleases(releases) {
  const seenIds = new Set();
  const seenContent = new Set();

  return releases.filter((release) => {
    const normalizedName = release.name
      ?.trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
    const contentKey = normalizedName
      ? `${normalizedName}|${release.release_date ?? ""}|${release.total_tracks ?? ""}`
      : null;

    if (
      seenIds.has(release.id) ||
      (contentKey && seenContent.has(contentKey))
    ) {
      return false;
    }

    if (release.id) seenIds.add(release.id);
    if (contentKey) seenContent.add(contentKey);
    return true;
  });
}

export function normalizeRelease(release, tracks) {
  const totalTracks = release.total_tracks ?? tracks.length;
  const durationMs = tracks.reduce(
    (total, track) => total + (track.durationMs ?? 0),
    0,
  );
  const isShortRelease =
    totalTracks > 1 &&
    totalTracks <= 6 &&
    (durationMs === 0 || durationMs <= 30 * 60 * 1000);
  const isSingle = release.album_group === "single" || totalTracks <= 1;
  const type = isSingle ? "single" : isShortRelease ? "ep" : "album";
  const releaseDate = release.release_date ?? "";

  return {
    id: release.id,
    name: release.name,
    type,
    releaseDate,
    year: releaseDate.slice(0, 4),
    artwork: {
      url: release.images?.[0]?.url ?? "",
      width: release.images?.[0]?.width ?? undefined,
      height: release.images?.[0]?.height ?? undefined,
    },
    spotifyUrl:
      release.external_urls?.spotify ??
      `https://open.spotify.com/album/${release.id}`,
    releaseUri: release.uri,
    playbackUri:
      type === "single" ? (tracks[0]?.uri ?? release.uri) : release.uri,
    tracks,
  };
}

export function compareReleaseDates(left, right) {
  const leftDate = Date.parse(left.releaseDate) || 0;
  const rightDate = Date.parse(right.releaseDate) || 0;
  return rightDate - leftDate;
}
