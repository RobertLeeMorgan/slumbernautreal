import "server-only";

const API_BASE = "https://api.spotify.com/v1";
const CATALOG_REVALIDATION_SECONDS = 43200;

let accessToken = null;
let accessTokenExpiresAt = 0;
let accessTokenRequest = null;

async function requestAccessToken() {
  const clientId = process.env.CLIENT_ID;
  const clientSecret = process.env.CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Spotify client credentials are not configured.");
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!response.ok) {
    throw new Error(`Spotify authentication failed (${response.status}).`);
  }

  const data = await response.json();
  accessToken = data.access_token;
  accessTokenExpiresAt = Date.now() + (data.expires_in ?? 3600) * 1000;

  return accessToken;
}

async function getAccessToken() {
  if (accessToken && Date.now() < accessTokenExpiresAt - 30000) {
    return accessToken;
  }

  if (!accessTokenRequest) {
    accessTokenRequest = requestAccessToken();
  }

  try {
    return await accessTokenRequest;
  } finally {
    accessTokenRequest = null;
  }
}

export async function spotifyGet(path) {
  const url = path.startsWith("https://") ? path : `${API_BASE}${path}`;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const token = await getAccessToken();
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: CATALOG_REVALIDATION_SECONDS },
    });

    if (response.status === 401 && attempt === 0) {
      if (accessToken === token) {
        accessToken = null;
        accessTokenExpiresAt = 0;
      }
      continue;
    }

    if (!response.ok) {
      throw new Error(`Spotify request failed (${response.status}).`);
    }

    return response.json();
  }

  throw new Error("Spotify authentication could not be refreshed.");
}
