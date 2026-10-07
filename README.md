# Slumbernaut

A single-page artist website built with Next.js 15. The release catalogue is fetched from Spotify and normalized on the server; the Featured Release player uses Spotify's Embed/iFrame API.

## Setup

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Create `.env.local` with the required values:

```dotenv
CLIENT_ID=your_spotify_client_id
CLIENT_SECRET=your_spotify_client_secret
NEXT_PUBLIC_SPOTIFY_ARTIST_ID=your_spotify_artist_id

NEXT_PUBLIC_PUBLIC_KEY=your_emailjs_public_key
NEXT_PUBLIC_SERVICE_ID=your_emailjs_service_id
NEXT_PUBLIC_TEMPLATE_ID=your_emailjs_template_id

# Optional; override the documented live site origin when deploying elsewhere.
NEXT_PUBLIC_SITE_URL=https://your-production-domain.example
```

Keep Spotify credentials server-side. The EmailJS public key, service ID, and template ID are intended for browser use. Never commit `.env.local` or real credentials.

## Scripts

```bash
npm run dev
npm run lint
npm test
npm run build
npm start
```

## Project Notes

- Tailwind CSS 4 is configured through `@tailwindcss/postcss`; design tokens and reduced-motion rules are in `app/globals.css`.
- Spotify catalogue requests revalidate every 12 hours. Singles and album/EP data are normalized in `lib/getRecords.js`; unavailable Spotify data does not fall back to hardcoded releases.
- `CLIENT_ID` and `CLIENT_SECRET` are used only by server-side Spotify helpers. Update the configured artist ID if the Spotify artist changes.
- The merch signup uses EmailJS and requires a template field named `user_email`.
- The Hero, Merch, and About sections use the supplied artwork in `assets/`; social sharing uses `public/main.png`.
- `NEXT_PUBLIC_SITE_URL` should be the deployed site origin when it differs from the documented live site. Vercel's production domain is preferred when available, with the deployment URL as a fallback.
