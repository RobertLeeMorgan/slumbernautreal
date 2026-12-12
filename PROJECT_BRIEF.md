# Slumbernaut — Project Brief

## Purpose and scope

Slumbernaut is an artist website for an anonymous psychedelic indie-folk music project. The current repository describes a single-page Next.js site whose principal goal is to direct visitors to Spotify, while making the catalogue, artist identity, social destinations and a future merch mailing list discoverable. Its visual direction uses space, night-sky and drifting imagery, dark colours and restrained vivid accents.

The rebuild brief in `AGENTS.md` sets the intended product requirements: a responsive, accessible, music-first page; Spotify-sourced releases; one featured listening area; a singles browser; an album/EP catalogue; a “coming soon” merch area with email signup; concise artist information; and a compact social footer. Those instructions are product/design requirements, not evidence of client-supplied specifications. The implementation generally follows this scope. The current merch area is explicitly a signup for future drops, rather than an operational shop.

## Current product and functionality

- **Single-page navigation and hero.** The current home page (`app/page.js`) renders Hero, Music, Merch, About and Footer sections. The hero uses supplied artwork, identifies the artist and provides Spotify and in-page music actions. `SiteHeader` offers section links and a mobile disclosure menu.
- **Live Spotify catalogue.** Server-side code obtains releases from the configured Spotify artist catalogue, requests release tracks, normalises the results, and supplies release artwork, dates, identifiers, URLs and track listings to the UI. The catalogue is sorted newest first. Singles appear in a horizontal carousel; albums and EPs are grouped in the album browser.
- **Featured release and embedded player.** The newest catalogue item is initially featured. Selecting a single updates the featured artwork, metadata and Spotify URI. A persistent Spotify iframe controller responds to that selected URI; it does not automatically start playback. For singles the player uses a primary track URI where available; for EPs and albums it uses the release URI.
- **Independent album browser.** Album/EP selection is local to the Albums section and does not change the featured player. It displays cover art, year/type, track number, title, duration, Spotify links and a release-level Spotify CTA.
- **Mailing list.** The Merch section uses EmailJS in the browser. The form validates a required email address, disables submission while pending, clears the address only after a successful response and reports success/failure with React Toastify. Its privacy context says the address is for merch-drop notifications.
- **Artist identity and outbound links.** The About copy describes the project without disclosing a personal identity. Shared platform data currently contains Spotify, Apple Music, Instagram, Bandcamp, YouTube and YouTube Music links. Footer links reuse this data.
- **Resilience states.** Spotify catalogue failure or an empty catalogue produces a text status in the music interface while the rest of the page remains in the page composition. Missing cover art and track listings have local fallbacks; Embed API failure leaves an external Spotify link available.

The design uses supplied local artwork in `assets/` and Spotify-provided cover artwork. The current About component imports `assets/main.png`; `assets/about1.png` is present but not used by that component. Social-sharing metadata references `public/main.png`.

## Evolution and milestones

Git history shows a substantial shift in product scope rather than a small visual refresh:

1. **November 2023 — initial deployment and responsive refinement.** Early commits include `deployment`, deployment debugging, public asset path fixes, responsive/mobile adjustments and metadata work. These establish an earlier deployed artist-site implementation.
2. **2024 — maintenance and optimisation.** February commits address optimisation, component naming and Node-version configuration. The repository history records repeated deployment and compatibility adjustments.
3. **2025 — expanded prototype and maintenance.** Earlier source included separate About, Merch and Shows routes, YouTube/event integrations, Spotify records, and a demo vinyl/store flow with cart/checkout and order handling. October commits describe security/dependency updates and getter optimisation; the history also records removal of tracked environment-file content. November work added API-variable configurability and theme adjustments. This was a broader multi-page prototype than the current site.
4. **7 October 2026 — single-page MVP rewrite.** Commit `ff7143a` (“mvp”) removes the old route/page architecture, demo shop/order paths and YouTube/events modules, and adds the current hero, featured release player, singles carousel, album browser, signup form, reusable presentation pieces and Spotify normalisation tests. The commit also reduces/updates dependencies, introduces Tailwind CSS 4 and Lenis, and replaces much of the former custom CSS.

The current app is therefore not a continuation of the earlier order or events systems. Those implementations are historically relevant but are not present in the current page flow.

## Technology stack

| Area | Current implementation |
|---|---|
| Framework and rendering | Next.js 15 App Router; React 18; asynchronous server-rendered home page with a Suspense boundary around catalogue retrieval |
| Language | JavaScript/JSX, plus an `.mjs` module for Spotify data normalisation and Node’s test runner |
| Styling | Tailwind CSS 4 through `@tailwindcss/postcss`; global CSS variables, typography, atmosphere, a small set of animation rules and reduced-motion overrides |
| Fonts | Next font optimisation with Space Grotesk for display and DM Sans for body text |
| Images | `next/image`; remote image allow-list for `*.scdn.co`; AVIF/WebP output formats |
| Music services | Spotify Web API for catalogue data; Spotify Embed/iFrame API for playback |
| Signup | `@emailjs/browser` and `react-toastify` |
| Interaction and icons | Lenis for smooth scrolling, IntersectionObserver for reveal effects, `react-icons` for platform/interface icons |
| Tooling | npm scripts for dev, lint, build, start and `node --test`; ESLint and `eslint-config-next` |

`package.json` does not declare a deployment adapter, database, application server outside Next.js, analytics package, carousel package or animation framework. The previous `react-switch`, `react-loader-spinner`, and several other dependencies have been removed from the current manifest.

## Architecture and data flow

The page composition is a Server Component in `app/page.js`. It renders the static artist sections and places `MusicData` inside Suspense. `MusicData` calls `getRecords()` and passes its normalized catalogue to `MusicSection`, which is a Client Component because release selection and album selection need browser state. Client-side state is kept within those components rather than managed in a global store.

The Spotify data path is:

```text
Spotify artist ID + server-only client credentials
                 ↓
       lib/spotify.js (token and API requests)
                 ↓
lib/getRecords.js (artist releases, pages and track requests)
                 ↓
lib/normalizeSpotify.mjs (dedupe, classify, normalize and sort)
                 ↓
app/page.js → MusicSection
       ├── FeaturedRelease → one SpotifyEmbed controller
       ├── SinglesCarousel → selected single updates featured state
       └── Albums → independent selectedAlbum state
```

`lib/spotify.js` is marked `server-only`. It obtains a client-credentials token, caches it in module memory until shortly before expiry, shares an in-flight token request, retries once after an authentication failure and applies Next fetch revalidation. `getRecords.js` paginates artist releases, requests each release’s tracks in batches of five, normalises data and catches catalogue-level failure. Track-fetch failure is caught per release, preserving that release with an unavailable/empty track list. The normalized release object includes type, release date/year, artwork dimensions, Spotify URL, release URI, playback URI and tracks.

The browser player has a separate responsibility: `SpotifyEmbed.jsx` loads Spotify’s iframe API once, creates a controller for the selected release and calls `loadUri` when the URI changes. It does not fetch or classify the catalogue. Album selection does not flow into this player.

## Significant decisions and trade-offs

- **Retain Next.js and server/client boundaries.** Catalogue access and credentials stay server-side while only interactive parts use client components. This avoids turning the whole page into a client-rendered app and keeps Spotify Web API concerns separate from iframe playback.
- **Use Spotify as the release source of truth.** The presentation does not keep a manually curated release list. This supports automatic promotion of the newest release, but the artist ID, Spotify credentials and API availability remain operational dependencies.
- **Normalize Spotify’s inconsistent release metadata.** `normalizeSpotify.mjs` deduplicates same-name/date/track-count entries, sorts newest-first and classifies single, EP or album. A release tagged as a Spotify single remains a single; otherwise a multi-track release of up to six tracks and no more than 30 minutes is treated as an EP. This is a pragmatic rule for ambiguous catalogue data and can misclassify edge cases.
- **Keep singles and albums as different interactions.** A selected single becomes the featured playback item, whereas album/EP browsing remains independent and uses outbound Spotify links. This preserves one primary player and separates discovery from playback.
- **Revalidate data rather than fetch on every page view.** Spotify fetches use a 43,200-second (12-hour) revalidation window. `getRecords` also uses React `cache` to avoid repeated work within a render/request context. Track expansion can still require multiple API calls, so the code limits concurrent release-track lookups to five.
- **Use a lightweight interaction stack.** The carousel uses native horizontal scrolling/snap plus buttons rather than a third-party carousel. Reveal effects use IntersectionObserver; transitions use CSS; Lenis is disabled when reduced motion is requested. This limits extra runtime dependencies.
- **Use EmailJS for the current signup scope.** The browser SDK avoids adding a project backend for this form. Its public key/service/template identifiers are explicitly browser-side configuration, unlike Spotify credentials.
- **Remove the previous commerce and event stack.** Current project scope treats merch as a future notification signup; historical cart, checkout, order storage, events and video integrations were removed in the MVP rewrite. The trade-off is a smaller focused site without the former prototype features.

## Technical challenges and solutions evidenced in code

- **Spotify token lifecycle:** the server helper reuses a still-valid token, deduplicates concurrent token requests and retries a request once after HTTP 401.
- **Variable catalogue response shape:** release pagination, missing artwork, ambiguous release classes, alternate editions and unavailable track requests are handled before data reaches components.
- **Avoiding redundant playback controls:** a single iframe controller follows React’s selected-release state; the album browser uses Spotify links rather than another embed.
- **Responsive art direction:** `next/image`, fixed aspect ratios for covers, `sizes` hints, mobile horizontal selectors and section-specific image masks support large source artwork across breakpoints.
- **Reduced-motion and keyboard use:** visible focus styles, semantic buttons/links, carousel `aria-pressed`, labels for icon links, reduced-motion CSS and reduced-motion handling in Lenis/scroll controls are present.
- **Credentials and environment handling:** `.gitignore` excludes `.env` and local environment files. Spotify credentials are referenced only from server-only code; EmailJS browser identifiers use `NEXT_PUBLIC_` variables by design.

## Testing, security and performance

The repository contains one automated test file, `lib/normalizeSpotify.test.mjs`, using Node’s built-in test runner. Its five cases cover single playback URI selection, Spotify single-group classification, short release/album classification, duplicate handling and newest-first date sorting. No component, browser, API integration, EmailJS, Spotify Embed or end-to-end tests are present in the current tracked source. `npm test`, `npm run lint` and `npm run build` are defined scripts; they were not run as part of this repository inspection.

Security measures visible in source include server-only Spotify helpers, environment-variable configuration, `.gitignore` exclusions for environment files, and no API route in the current app. EmailJS identifiers are intentionally public; this repository does not evidence server-side signup validation, rate limiting, a privacy policy or a consent-management system. No security scan or formal threat model is documented in the current project files. Historical commits do record dependency/security maintenance, including a 2025 dependency vulnerability update, but no current audit result is available.

Performance provisions include Next Image optimisation and sizing, lazy loading by default for non-priority images, hero priority loading, a bounded Spotify track-fetch batch, API revalidation, a single iframe player, and transform/opacity-oriented CSS effects. Current source does not evidence measured performance scores, production monitoring, analytics, load testing or a catalogue-size benchmark.

## Deployment and infrastructure

The project is a standard Next.js application. `package.json` provides `next build` and `next start`; the current `README.md` describes local setup and environment configuration. No Dockerfile, infrastructure-as-code, CI workflow, deployment manifest or committed Vercel configuration is present in the current tracked file list. The README in the 2025 history and current metadata fallback point to Vercel, but that is not evidence that the current revision is deployed or that the deployment is healthy. The site origin can be set through `NEXT_PUBLIC_SITE_URL`; the layout also considers Vercel production/deployment URL variables and otherwise falls back to `https://slumbernautreal.vercel.app`.

Required configuration names are documented in `README.md`: `CLIENT_ID`, `CLIENT_SECRET`, `NEXT_PUBLIC_SPOTIFY_ARTIST_ID`, `NEXT_PUBLIC_PUBLIC_KEY`, `NEXT_PUBLIC_SERVICE_ID` and `NEXT_PUBLIC_TEMPLATE_ID`; `NEXT_PUBLIC_SITE_URL` is optional. This brief intentionally contains no credential values.

## Demonstrable technical competencies

The repository provides evidence of experience with:

- Next.js App Router, React Server/Client Component boundaries, Suspense and request-time data presentation.
- Third-party API authentication, token expiry, retries, pagination, caching/revalidation and bounded concurrency.
- Normalising and testing externally sourced catalogue data, including sorting, deduplication and classification rules.
- Integrating an external iframe player with React state while separating playback from catalogue retrieval.
- Responsive interface composition, image optimisation, accessible controls, reduced-motion behaviour and low-dependency animation patterns.
- Browser-side transactional form state and asynchronous feedback using EmailJS and Toastify.
- Dependency/security maintenance and staged product-scope reduction, as recorded in commit history.

These are repository-backed competencies only; they do not establish which work was personally authored or the level of responsibility held.

## Business value and outcomes

The intended conversion priorities stated in the project instructions are Spotify listening first, with catalogue exploration and future merch notification signup as supporting goals. The current interface implements direct listening links, embedded playback, release browsing and an email capture form for merch notifications. The documented site identity and links support discovery across music/social platforms.

No repository evidence establishes visitor numbers, conversion rates, email signups, sales, revenue, client satisfaction, business impact or commercial ownership. The current implementation labels merch “Coming soon”; there is no current checkout or order-processing flow.

## Relevant links

- **Source repository:** [github.com/RobertLeeMorgan/slumbernautreal](https://github.com/RobertLeeMorgan/slumbernautreal) (configured Git remote; access/current availability not verified).
- **Documented site URL:** [slumbernautreal.vercel.app](https://slumbernautreal.vercel.app) (listed in historical README and used as a metadata fallback; current deployment status not verified).
- **Spotify artist:** [Slumbernaut on Spotify](https://open.spotify.com/artist/4Z4SX46wN0h6BL8geY82nt).
- **Other configured artist links:** [Apple Music](https://music.apple.com/us/artist/slumbernaut/1496457270), [Instagram](https://www.instagram.com/slumbernaut/), [Bandcamp](https://slumbernaut.bandcamp.com/), [YouTube](https://www.youtube.com/@slumbernautband), [YouTube Music](https://www.youtube.com/channel/UC3j10n7jg694Mj5MNx_p7uQ).

## Manual confirmation required

Before reusing this brief for a CV, portfolio, proposal or interview, confirm:

- Your personal role, responsibilities, authorship, collaborators and the parts of the work you led or contributed to.
- Whether the work was self-initiated, commissioned, client work or an artist-owned project; any client brief, constraints, approvals or commercial arrangement.
- Whether the current revision is deployed at the documented Vercel URL, and which URL should be presented as the live project.
- Whether Spotify and EmailJS configuration are active in production, and whether signup submissions are reaching the intended list/template.
- The current status and ownership of merch plans, mailing-list handling, privacy disclosures and any future commerce scope.
- Any defensible outcomes such as listening clicks, signups, sales, audience growth, performance measurements or user feedback; none are established by this repository.
- Whether the historical shop, order workflow, show calendar and YouTube features ever operated in production or were prototypes only.
- Whether project dates and milestone descriptions should be attributed to you individually, rather than treated as repository commit dates.

Repository-state caveats observed during inspection: the working tree has existing uncommitted edits to `app/layout.js` and `data/links.js`, and deletes the three tracked reference images under `resources/`. The current `app/layout.js` imports `data/platformLinks`, while the visible data module is `data/links.js`; this import/module alignment should be checked before claiming the checked-out working tree builds. The About component also uses `assets/main.png` rather than the supplied `assets/about1.png` named in the project instructions. These findings were not changed or build-verified.
