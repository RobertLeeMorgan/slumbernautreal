# Slumbernaut Website — Agent Instructions

## 1. Project Goal

Rebuild the existing Slumbernaut website as a polished, immersive, single-page artist website.

Slumbernaut is an anonymous psychedelic indie-folk artist with a strong visual identity built around space, drifting/floating imagery, vivid psychedelic colour, silhouettes, stars, cosmic environments, nature, seasons, and introspection.

The site should feel:

- immersive
- atmospheric
- contemporary
- slightly psychedelic
- distinctly space-themed
- music-first
- visually rich without becoming cluttered
- intentional rather than template-like
- premium but not corporate
- artistic without sacrificing usability

The primary conversion goal is **Spotify listening**.

Secondary goals are:

- exploration of the artist's catalogue
- future merch conversion
- mailing-list signup
- communicating the Slumbernaut identity
- links to relevant social/music platforms

This is now a **single-page website**. Remove obsolete routes, components, APIs, styles, and architecture where appropriate.

Do not preserve existing code merely because it exists.

The exceptions are the existing Spotify/API logic and useful configuration/data explicitly identified below.

---

# 2. Framework Decision

Keep the project in **Next.js 15**.

Do not migrate to Astro.

Although this is primarily a content site, the existing Spotify integration, dynamic catalogue, Spotify Embed interaction, EmailJS signup, animated interactive sections, and client-side state make the existing Next/React architecture appropriate.

The application should remain dynamically maintained by Spotify data rather than depending on manually maintained release content.

Use the existing Next.js App Router structure if present.

Prefer Server Components for static/server-rendered structure and data fetching.

Use Client Components only where browser-side interaction is actually required, including:

- Spotify Embed controller
- singles carousel
- selected release interaction
- album selector
- Lenis
- EmailJS signup
- toast notifications
- interaction/scroll animation where necessary

Do not turn the entire page into a Client Component.

---

# 3. Existing Code and Assets

The existing application may otherwise be substantially rewritten.

## Preserve and extend `/lib`

Pay particular attention to:

- `/lib/getBio`
- `/lib/getRecords`

These contain the existing Spotify API implementation.

Understand the existing implementation before changing it.

Reuse the existing authentication/token strategy unless there is a genuine technical reason not to.

`getRecords` must be expanded/refactored so the UI receives clean normalized release data.

Create additional Spotify helpers if this produces cleaner responsibilities.

Do not duplicate Spotify authentication logic across multiple files.

---

## Existing assets

Use:

```text
/assets/hero.png
/assets/merch.png
/assets/about1.png
```

for:

```text
hero.png   → Hero
merch.png  → Merch
about1.png → About
```

These assets are intentional and should form important parts of their respective compositions.

Use:

```text
/public/main.png
```

as the primary SEO/Open Graph/social sharing image.

---

## Design references

Reference images exist in:

```text
/resources/latest-carousel-merch-about-ref.png
/resources/hero-ref.png
/resources/album-ref.png
```

These are important visual references.

Use:

```text
hero-ref.png
```

for the overall Hero composition and visual direction.

Use:

```text
latest-carousel-merch-about-ref.png
```

for:

- Featured/latest release
- Singles carousel
- Merch
- About

Use:

```text
album-ref.png
```

for the Albums section.

Do not blindly reproduce the references pixel-for-pixel.

Use them to understand:

- composition
- hierarchy
- scale
- spacing
- visual weight
- image placement
- section relationships
- intended atmosphere

Improve details where necessary for responsive behaviour, accessibility, usability, or visual consistency.

---

## Existing links

`/components/Links.jsx` contains the existing social/platform URLs.

The component itself may be removed.

However, preserve and reuse the URLs.

Prefer extracting them into a simple reusable data/config module rather than keeping URLs embedded inside presentation components.

---

# 4. Dependencies

Existing dependencies include:

```json
{
  "@emailjs/browser": "^3.12.1",
  "next": "^15.5.4",
  "react": "^18",
  "react-dom": "^18",
  "react-icons": "^4.12.0",
  "react-loader-spinner": "^5.4.5",
  "react-switch": "^7.0.0",
  "react-toastify": "^11.0.5",
  "typeface-space-mono": "^1.1.13"
}
```

Install and configure Tailwind CSS using the correct integration for the installed Next.js version.

Install Lenis for smooth scrolling.

Use `react-icons` for:

- Spotify
- social platforms
- arrows
- interface icons
- simple supporting iconography

Do not introduce another icon library without a clear need.

Remove dependencies that are genuinely obsolete after the rebuild.

Do not install animation libraries merely for convenience. Prefer:

- CSS transitions
- CSS transforms
- IntersectionObserver
- small React animation utilities
- Lenis

Do not add Framer Motion unless a specific interaction genuinely requires it and cannot reasonably be implemented with the existing stack.

---

# 5. Styling Architecture

Replace the old custom styling architecture with Tailwind.

The existing custom CSS may be removed entirely where obsolete.

Use Tailwind directly in components for:

- layout
- spacing
- responsive behaviour
- typography
- colour
- borders
- sizing
- common transition states

Small amounts of global CSS are acceptable for:

- CSS variables/design tokens
- font declarations
- resets
- complex pseudo-elements
- unusual gradients
- reusable animation keyframes
- Lenis requirements
- effects that are substantially clearer in CSS than Tailwind

Do not move ordinary component styling into large CSS files.

---

# 6. Design Tokens

Establish global design tokens rather than scattering arbitrary colours throughout components.

At minimum create tokens for:

```text
background
background-elevated
surface
surface-soft

foreground
foreground-muted
foreground-subtle

border
border-strong

accent-primary
accent-secondary
accent-tertiary

spotify
```

The exact palette should be chosen while implementing the design, but the direction is:

### Base

Very dark neutral / near-black space background.

Avoid generic navy SaaS styling.

The site should generally live around:

```text
near-black
charcoal-black
deep violet-black
```

rather than obvious blue-black.

### Accents

Use vivid cosmic colour strategically.

Appropriate families include:

- electric violet
- magenta
- hot pink
- saturated purple
- cyan
- occasional warm orange/red

Use gradients where appropriate.

Avoid making every component multicoloured.

Colour should concentrate around:

- artwork
- glow
- active states
- CTA interactions
- transitions
- selected releases
- section atmosphere

Large amounts of negative dark space are desirable.

---

# 7. Typography

Choose typography appropriate to psychedelic indie music and the space theme without becoming novelty typography.

Use a strong modern sans-serif for major display typography.

Recommended direction:

- `Space Grotesk` or similarly characterful geometric sans for headings/display
- `Inter` or similarly highly readable sans for body/interface copy
- existing `Space Mono` only for small metadata, labels, release dates, track numbers, counters, or technical-style microcopy

If additional fonts are required, load them efficiently using Next's font system.

Avoid using monospace extensively.

Typography should provide much of the site's visual identity.

Desktop hero typography should be large and confident.

Use fluid sizing through `clamp()` or appropriate Tailwind responsive values.

---

# 8. Shared Components

Create reusable components where repetition actually exists.

Likely shared UI:

```text
Container
SectionLabel
Button
IconButton
SpotifyButton
SectionHeading
Artwork
SocialLinks
```

Do not create components for trivial one-off markup.

Buttons should share common interaction behaviour.

Primary CTA behaviour:

- subtle lift or directional movement
- colour/glow response
- approximately 200–350ms transition
- clear focus state
- no exaggerated bouncing

Arrow icons may translate slightly on hover.

Spotify CTAs should remain immediately recognisable as Spotify actions.

---

# 9. Page Structure

The final single-page structure should be:

```text
Header / Navigation

Hero

Music
  Featured Release
  Singles Carousel
  Albums

Merch / Mailing List

About

Footer
```

Do not add sections simply to make the site longer.

---

# 10. Header / Navigation

Create a minimal navigation appropriate to the immersive design.

Navigation should provide access to the important page areas, likely:

```text
Music
Albums
Merch
About
```

and a prominent Spotify action where appropriate.

Desktop navigation should remain visually lightweight.

Mobile navigation must be deliberately designed rather than simply wrapping desktop navigation.

A compact mobile menu is acceptable.

Use smooth anchor scrolling integrated correctly with Lenis.

Header behaviour may transition between transparent and subtly backed/blurred as the user leaves the hero.

Do not create a large conventional corporate navigation bar.

---

# 11. Hero

Use:

```text
/assets/hero.png
```

and:

```text
/resources/hero-ref.png
```

as the primary reference.

The Hero must be evergreen.

Do not tie it to:

- newest release artwork
- upcoming release
- release date
- temporary promotion

It should communicate the Slumbernaut identity independently of release cycles.

The Hero should contain:

- Slumbernaut name/identity
- concise supporting copy where appropriate
- strong Spotify CTA
- minimal navigation/secondary action if useful
- hero artwork/background composition

Spotify is the primary conversion.

The hero should occupy approximately the initial viewport and feel immersive.

Avoid excessive UI overlays.

The hero artwork should have enough visual space to breathe.

Use gradients/overlays where required to ensure typography remains readable.

---

# 12. Hero → Music Transition

The transition from the Hero into Music is an important part of the experience.

Use a subtle space-like transition.

Possible techniques:

- layers drifting at slightly different speeds
- subtle vertical parallax
- slow scale changes
- background glow movement
- stars moving more slowly than foreground content
- content appearing to float into position
- soft opacity transition

Do not turn the page into a scroll-animation demo.

Animations should support the sensation of drifting through space.

Avoid:

- large aggressive parallax
- scroll-jacking
- excessive rotation
- constant animation
- animations that delay access to content

Respect `prefers-reduced-motion`.

---

# 13. Spotify Data Architecture

Spotify Web API data and Spotify Embed playback are separate concerns.

Maintain this separation.

The Web API supplies:

- release information
- artwork
- dates
- Spotify IDs
- Spotify URIs
- external URLs
- album information
- track listings

The Spotify Embed/iFrame API handles playback.

The player should consume identifiers/URIs obtained through the normalized Spotify record data.

Do not create an unrelated second source of release metadata for the player.

---

# 14. `getRecords`

Inspect the existing implementation first.

Refactor/extend it so the site can reliably obtain:

```text
singles
albums
album tracks
latest appropriate release
Spotify IDs
Spotify URIs
Spotify URLs
artwork
release dates
```

Normalize Spotify's response before giving it to presentation components.

The UI should not contain repeated knowledge of raw Spotify response structures.

Suggested conceptual structure:

```ts
type Release = {
  id: string;
  name: string;
  releaseDate: string;
  year: string;
  artwork: {
    url: string;
    width?: number;
    height?: number;
  };
  spotifyUrl: string;
  releaseUri: string;
  playbackUri?: string;
};

type Single = Release & {
  type: "single";
};

type AlbumTrack = {
  id: string;
  name: string;
  trackNumber: number;
  durationMs: number;
  uri: string;
  spotifyUrl: string;
};

type Album = Release & {
  type: "album";
  tracks: AlbumTrack[];
};
```

Types may be implemented with TypeScript if the project is migrated incrementally to TS, or represented cleanly in JavaScript if keeping JS.

Do not perform a gratuitous whole-project TypeScript migration unless it materially improves the rebuild.

---

# 15. Release Classification

Classify Spotify releases into three user-facing categories:

```text
single → Singles carousel
EP     → Albums section
album  → Albums section
```

The Featured Release is independent of these catalogue sections.

`Featured Release` should represent the **newest eligible Slumbernaut release overall**, whether that release is:

- a single
- an EP
- an album

This ensures that when Slumbernaut releases a new EP or album, the website automatically promotes it rather than continuing to feature an older single.

Determine EP classification from the actual Spotify catalogue data available. Where Spotify metadata is ambiguous, use the release's track count and catalogue context to make a sensible normalized classification.

Avoid duplicate releases where Spotify exposes multiple market/version entries for effectively the same release.

Sort releases newest-first unless a particular UI requires another order.

The normalized data layer should expose enough information that presentation components do not need to understand Spotify's raw classification quirks.

---

# 16. Featured Release

The first Music component is the primary interactive listening area.

Initial state:

Initial state:

```text
selectedRelease = newest eligible release across singles, EPs and albums
```

The Featured Release therefore always represents the artist's newest music by default.

For playback:

```text
single
→ load the primary track URI

EP
→ load the release/album URI

album
→ load the release/album URI
```

This allows the same Spotify Embed to naturally behave as a single-track player for singles and a multi-track release player for EPs/albums.

When a user selects a release from the Singles carousel, `selectedRelease` changes to that single.

It should visually communicate that this is the current/latest release.

Use the reference:

```text
/resources/latest-carousel-merch-about-ref.png
```

as design guidance.

Display appropriate information such as:

- artwork
- release title
- release date/year
- Spotify player
- Spotify CTA where useful

Do not overload it with metadata.

Artwork and title should carry the hierarchy.

---

# 17. Spotify Embed

Use Spotify's Embed/iFrame API rather than implementing custom audio playback.

Create one persistent player controller.

Do not create one Spotify iframe for every single.

Conceptually:

```text
Spotify records
      ↓
selectedRelease
      ↓
FeaturedRelease UI
      ↓
SpotifyEmbed
```

The player should initially load:

```text
latestRelease.playbackUri
```

For a standalone single, prefer its track URI when the release contains one primary track.

Keep separate concepts for:

```text
releaseUri
playbackUri
```

where necessary.

The Spotify player must not be responsible for determining application state.

React state controls the selected release.

The player reacts to that state.

---

# 18. Singles Carousel Interaction

The Singles section is a horizontally navigable visual catalogue.

Use release artwork as the primary interaction target.

Requirements:

- newest-first ordering
- clear selected state
- keyboard accessibility
- touch/swipe support
- mouse/trackpad support
- previous/next controls where appropriate
- responsive number of visible releases
- no awkward partially inaccessible cards
- usable without precise dragging

Do not introduce a heavy carousel library unless genuinely necessary.

Prefer CSS scroll snapping plus lightweight React control logic if sufficient.

Desktop may show several covers simultaneously.

Mobile should naturally expose fewer.

---

# 19. Selecting a Single

Selecting a single from the carousel must:

1. update `selectedRelease`
2. update Featured Release artwork
3. update title
4. update release metadata
5. update relevant Spotify URL
6. tell the existing Spotify Embed controller to load the selected release's `playbackUri`
7. animate the content change subtly

Do not recreate the entire page.

Do not create another player.

Do not automatically begin playback.

The user should explicitly initiate playback through Spotify.

When an older single is selected, change contextual labelling from something equivalent to:

```text
Latest Release
```

to:

```text
Selected Release
```

or another clean equivalent.

The newest release should still be identifiable in the carousel.

Selecting a single must **not automatically scroll the page back to the Featured Release**.

The selection should update the Featured Release and Spotify Embed in place while preserving the visitor's current scroll position.

The carousel's active state must provide immediate visual confirmation of the selection.

Keep the Singles carousel sufficiently close to the Featured Release in the page composition that the relationship between the two interfaces remains understandable.

Do not duplicate the Spotify player inside the carousel merely to keep playback visible.

---

# 20. Featured Release Transitions

Changing releases should feel polished.

Use short transitions such as:

```text
old artwork:
opacity ↓
slight scale ↓

new artwork:
opacity ↑
slight scale ↑

metadata:
small vertical drift + fade
```

Keep the transition around a few hundred milliseconds.

Do not create long delays between click and updated content.

The Spotify player should update promptly.

Avoid psychedelic animation merely for novelty.

---

# 21. Albums

Use:

```text
/resources/album-ref.png
```

as the main design reference.

Albums are a catalogue/exploration interface rather than the site's primary player.

Do **not** make selecting an album update the Featured Release player above.

The Albums section maintains its own:

```text
selectedAlbum
```

state.

Default:

```text
selectedAlbum = newest album
```

---

# 22. Album Layout

Desktop should broadly follow:

```text
large artwork       album information
                    album title
                    year
                    track listing
                    Spotify CTA

album selector / smaller covers
```

The artwork should be visually substantial.

The track list should feel integrated into the composition rather than appearing as a generic data table.

Track rows should display only useful information:

```text
track number
track title
duration
```

Optionally provide subtle Spotify/external-link behaviour where appropriate.

Do not add unnecessary album metadata.

---

# 23. Album Selector

Display other albums as smaller artwork thumbnails/icons.

Selecting one should:

1. update `selectedAlbum`
2. transition the large artwork
3. transition album title/year
4. transition track list
5. update Spotify album link
6. update active thumbnail state

Use subtle themed motion:

- crossfade
- slight floating translation
- restrained scale
- staggered track appearance if it remains fast

Avoid large layout shifts.

The selector must be accessible by keyboard.

On mobile, use a horizontal selector if necessary.

---

# 24. Album Playback Decision

Do not place another full Spotify Embed in Albums.

The primary listening experience belongs to Featured Release.

Albums should provide:

```text
Listen on Spotify
```

or equivalent.

This prevents the page from accumulating multiple competing players.

Track rows may link to Spotify if cleanly implemented, but do not turn every row into a visually noisy button.

---

# 25. Merch

Use:

```text
/assets/merch.png
```

and the merch composition in:

```text
/resources/latest-carousel-merch-about-ref.png
```

The store is not yet live.

Present this intentionally as:

```text
Merch
Coming soon
```

rather than making it look like an unfinished feature.

The merch visual should carry substantial weight.

Use the mailing list as the conversion:

```text
Get notified when merch drops
```

or similarly concise copy.

---

# 26. Mailing List

Reuse the existing `@emailjs/browser` setup/logic.

Do not create an unnecessary backend if the existing EmailJS integration is suitable.

Provide:

```text
email input
submit action
clear loading state
success feedback
error feedback
```

Use `react-toastify` for feedback.

Validate the email before submission.

Prevent repeated submission while pending.

Do not clear the input until successful submission.

Success should feel understated and appropriate to the site.

Ensure environment variables/secrets remain correctly handled.

Never expose secrets that should remain server-side.

Include concise, unobtrusive privacy context near the email signup so visitors understand that their email is being submitted for merch/release notifications.

If an existing privacy policy exists, link to it.

If no privacy policy exists, do not invent detailed legal terms or claims. Keep the wording factual and minimal and structure the UI so a privacy-policy link can easily be added later.

Do not use pre-checked marketing consent controls or misleading signup behaviour.

---

# 27. About

Use:

```text
/assets/about1.png
```

and the About composition from:

```text
/resources/latest-carousel-merch-about-ref.png
```

The About section should remain concise.

Slumbernaut's anonymity is intentional.

Do not invent:

- real name
- location
- biography
- personal history
- identity details

Use `getBio` where the existing Spotify bio/content integration provides appropriate information.

Preserve the artist's mystery.

The image and atmosphere should carry much of the section.

Do not create a long conventional artist biography unless actual source content supports it.

---

# 28. Footer

Keep the footer compact.

Use the URLs currently available through:

```text
/components/Links.jsx
```

even if that component is replaced.

Use appropriate `react-icons` platform icons.

Include only useful destinations.

Likely:

- Spotify
- Instagram/social platforms actually present
- other music/platform links already configured

Do not invent accounts.

Include appropriate copyright information.

Avoid turning the footer into another major content section.

---

# 29. Lenis

Install and configure Lenis correctly.

Use it for smooth scrolling rather than fake CSS-only smooth behaviour.

Ensure:

- anchor links work
- browser behaviour remains usable
- mobile behaviour is appropriate
- reduced-motion users are respected
- it does not interfere with carousel horizontal scrolling
- it does not interfere with keyboard navigation

Do not use Lenis to heavily alter scroll speed.

The site should still feel like normal scrolling, just smoother.

---

# 30. Scroll Animation System

Create a small reusable reveal system rather than writing unrelated animation logic in every component.

Possible variants:

```text
fade
fade-up
float-up
float-side
scale-in
```

Keep durations/easing consistent.

Space-themed movement should generally feel:

```text
slow acceleration
soft deceleration
small translation
slight depth
```

not:

```text
bouncy
spring-heavy
cartoonish
fast
```

Use IntersectionObserver or similarly lightweight logic.

Animate only where it adds hierarchy.

Large artwork may move slightly differently from text to create depth.

Do not animate every element independently.

---

# 31. Background / Atmosphere

The site should visually connect sections rather than look like separate rectangular landing-page blocks.

Use:

- large gradients
- subtle radial glow
- atmospheric colour bleed
- restrained stars/noise
- layered dark backgrounds
- occasional section-specific colour shifts

Avoid excessive boxed cards.

Avoid obvious SaaS-style containers.

Allow imagery, typography, and negative space to define sections.

Background effects must not significantly harm rendering performance.

---

# 32. Responsiveness

The entire site must be deliberately responsive.

Design for at least:

```text
large desktop
desktop/laptop
tablet
mobile
small mobile
```

Do not merely stack desktop columns and call the result responsive.

Review each section individually.

### Hero

Mobile:

- readable display typography
- artwork remains meaningful
- CTA immediately available
- no important imagery hidden behind text

### Featured Release

Mobile:

- artwork remains prominent
- player fits viewport width
- metadata remains clear
- no horizontal overflow

### Singles

Mobile:

- touch-friendly horizontal interaction
- scroll snapping
- obvious active selection
- adequate artwork size

### Albums

Mobile should likely become:

```text
album selector
large artwork
album title / metadata
track list
Spotify CTA
```

or another ordering that gives the artwork and current album strong hierarchy.

Do not squeeze the desktop two-column layout into narrow screens.

### Merch

Stack content intentionally.

Keep email signup easy to use with touch.

### About

Avoid overly tall empty compositions.

Crop/use artwork intelligently.

---

# 33. Accessibility

Accessibility is required.

Include:

- semantic HTML
- correct heading hierarchy
- alt text
- keyboard navigation
- visible focus states
- accessible carousel controls
- labelled icon-only buttons
- sufficient contrast
- reduced-motion support
- usable forms
- meaningful link text

Do not make hover the only way to discover an action.

Decorative imagery/effects should not create unnecessary screen-reader noise.

---

# 34. Images

Use `next/image` where appropriate.

Avoid unnecessary image loading.

Prioritise the Hero's important image correctly.

Lazy-load below-the-fold imagery where appropriate.

Spotify artwork dimensions are known through the API; use this information to avoid layout shift.

Do not upscale small Spotify artwork unnecessarily.

Preserve artwork aspect ratio.

Do not distort album covers.

The supplied artwork is intentional source material.

Do not:

- generate replacement artwork
- create fake album covers
- replace supplied imagery with generic gradients
- create AI-style approximations of the supplied images
- invent promotional imagery
- substitute stock imagery

Use:

```text
/assets/hero.png
/assets/merch.png
/assets/about1.png
Spotify-provided release artwork
```

as the site's primary visual material.

CSS gradients, stars, glow, texture and atmospheric effects may support these assets, but should not replace them.

---

# 35. SEO

Use:

```text
/public/main.png
```

for Open Graph/social metadata.

Implement appropriate Next metadata including:

- title
- description
- canonical URL if known/configured
- Open Graph
- Twitter/X card metadata where appropriate
- favicon/assets if available

Use sensible artist/music metadata.

Do not invent facts.

Ensure the page has one clear H1.

Use semantic section headings.

If structured data is added, use only accurate information available from the project.

---

# 36. Performance

This is a visually rich site but it should remain performant.

Avoid:

- unnecessary animation libraries
- giant JS bundles
- multiple Spotify players
- repeated Spotify requests
- loading every interactive component eagerly
- huge unoptimised background assets
- unnecessary rerenders

Keep animation primarily transform/opacity based.

Respect Next server/client boundaries.

Fetch Spotify catalogue data efficiently.

Avoid waterfall API requests where calls can safely be parallelized.

Cache/revalidate Spotify data sensibly so every visitor does not trigger unnecessary Spotify API work while new releases still appear without rebuilding/redeploying the site.

The site should update from Spotify dynamically.

A reasonable revalidation period is preferable to either:

- permanent static data
- fetching the complete Spotify catalogue on every request

Choose an appropriate strategy based on the existing implementation.

---

# 37. Loading / Failure Behaviour

Spotify failure must not destroy the entire site.

Handle:

```text
Spotify API unavailable
no releases
missing artwork
album track fetch failure
Embed API failure
```

gracefully.

The Hero, Merch, About, navigation and Footer should remain usable.

Avoid large loading spinners unless genuinely necessary.

Prefer:

- reserved layout space
- subtle skeleton/fade
- graceful fallback content

The existing `react-loader-spinner` dependency does not need to be retained merely because it exists.

Do not hardcode fake or stale catalogue content as a fallback for Spotify.

Do not leave development/mock releases in production source code.

If live Spotify catalogue data cannot be obtained, render a graceful unavailable state for the affected music interface while keeping the rest of the website operational.

A Spotify failure must never cause old hardcoded release information to masquerade as current data.

---

# 38. Data Flow

Aim for a clean flow similar to:

```text
Spotify API helpers
        ↓
normalized discography
        ↓
page/server component
        ↓
Music section
        │
        ├── FeaturedRelease
        │      ↓
        │   SpotifyEmbed
        │
        ├── SinglesCarousel
        │
        └── Albums
               ↓
           AlbumSelector
```

Interactive state should stay close to where it is needed.

Do not introduce Redux, Zustand, Context, or another global state solution for this.

Normal React state is sufficient.

---

# 39. Suggested Component Structure

Use this only as a sensible baseline; adapt where the actual implementation benefits from another split.

```text
app/
  layout.*
  page.*
  globals.css

components/
  Header.*
  Hero.*
  MusicSection.*
  FeaturedRelease.*
  SpotifyEmbed.*
  SinglesCarousel.*
  Albums.*
  AlbumSelector.*
  Merch.*
  MailingListForm.*
  About.*
  Footer.*
  SocialLinks.*
  ui/
    Button.*
    IconButton.*
    SectionHeading.*
    Container.*

lib/
  getBio.*
  getRecords.*
  spotify.*
  ...

data/
  links.*

assets/
  hero.png
  merch.png
  about1.png

public/
  main.png
```

Do not force this structure if the existing project has a cleaner equivalent.

---

# 40. Maintainability

Do not produce one giant page component.

Do not produce dozens of tiny meaningless components.

Separate based on:

- responsibility
- reusable behaviour
- independent interaction
- major page sections

Keep content/data separate from complicated presentation where useful.

Avoid hardcoding Spotify release content.

Avoid hardcoding social URLs already available elsewhere.

Avoid repeated utility-class strings when a genuine shared component solves the problem.

Do not abstract one-off styling prematurely.

---

# 41. Code Quality

Code should be:

- readable
- maintainable
- idiomatic React/Next
- appropriately componentized
- free from dead code
- free from obsolete comments
- free from abandoned implementations
- free from duplicate data
- free from unnecessary dependencies

Use clear names.

Prefer:

```text
selectedRelease
selectedAlbum
playbackUri
albums
singles
```

over vague names such as:

```text
data
item
current
stuff
```

Keep Spotify transformation logic out of UI components.

---

# 42. Do Not Preserve Old Architecture for Compatibility

This is a redesign/rebuild.

It is acceptable to:

- delete old pages
- delete old components
- delete obsolete API integrations
- remove YouTube integration
- remove Google integration
- remove old styling
- restructure components
- change layouts
- remove unused dependencies
- rewrite the main page

Do not spend time preserving obsolete behaviour.

Preserve only valuable existing logic/data, particularly:

```text
/lib/getBio
/lib/getRecords
social URLs
EmailJS configuration/logic
```

and extend/refactor these cleanly.

---

# 43. Visual Anti-Patterns

Do not make the site look like:

- a SaaS landing page
- a developer portfolio
- a generic Spotify clone
- a grid of Bootstrap cards
- a dashboard
- a music streaming application
- a neon cyberpunk template

Avoid:

- excessive glassmorphism
- borders around everything
- repeated rounded cards
- excessive pills
- gradients on every text element
- excessive blur
- random animated particles everywhere
- huge amounts of UI chrome

The site is an artist experience first.

Spotify provides the streaming infrastructure.

---

# 44. Interaction Principle

Every major interaction should have a clear purpose.

```text
Hero CTA
→ Spotify

Single artwork
→ select release + update player

Spotify player
→ listen

Album thumbnail
→ inspect album

Album CTA
→ Spotify album

Merch email
→ future merch notification

Social icon
→ external platform
```

Avoid interactions that exist solely to demonstrate animation.

---

# 45. Overall Experience

The intended progression is:

```text
SPACE / IDENTITY
        ↓
DISCOVER CURRENT MUSIC
        ↓
LISTEN
        ↓
EXPLORE SINGLES
        ↓
EXPLORE ALBUMS
        ↓
DISCOVER FUTURE MERCH
        ↓
LEARN ABOUT SLUMBERNAUT
        ↓
EXTERNAL / SOCIAL LINKS
```

The user should reach playable music quickly.

The page should become slightly calmer after the Hero rather than maintaining maximum visual intensity everywhere.

Use rhythm:

```text
immersive
↓
focused
↓
interactive
↓
spacious
↓
visual
↓
quiet
```

This contrast is important.

---

# 46. Implementation Priority

Work in this order:

1. Inspect current repository.
2. Inspect `/lib/getBio` and `/lib/getRecords`.
3. Inspect existing Spotify environment/configuration.
4. Inspect `/components/Links.jsx`.
5. Inspect existing EmailJS implementation.
6. Inspect all supplied reference images.
7. Establish clean Next/Tailwind foundation.
8. Establish design tokens and typography.
9. Refactor Spotify data layer.
10. Verify normalized singles/albums/track data.
11. Build page shell/header.
12. Build Hero.
13. Build Featured Release.
14. Implement one persistent Spotify Embed controller.
15. Build Singles carousel.
16. Connect carousel selection to Featured Release/player.
17. Build Albums browser.
18. Build Merch/signup.
19. Build About.
20. Build Footer.
21. Add restrained scroll/interaction animations.
22. Complete responsive pass.
23. Complete accessibility pass.
24. Complete SEO metadata.
25. Complete performance/cleanup pass.
26. Remove obsolete code and dependencies.
27. Run production build and resolve errors.

Do not begin by deleting the Spotify implementation before understanding it.

---

# 47. Verification

Before considering the rebuild complete, verify:

### Spotify

- Spotify authentication works.
- Releases load successfully.
- Singles are correctly classified.
- Albums are correctly classified.
- Albums have track listings.
- Duplicate releases are handled.
- Latest release selection is correct.
- Spotify artwork loads.
- Spotify links are correct.
- Featured player initializes correctly.
- Selecting a single updates the player.
- Selecting a single does not autoplay unexpectedly.
- Album selection does not alter the Featured player.

### Interaction

- carousel works with mouse
- carousel works with touch
- carousel works with keyboard
- album picker works with keyboard
- navigation anchors work
- Lenis does not break horizontal carousel interaction
- reduced motion works
- animations do not block interaction

### Mailing list

- invalid email rejected
- submission loading state works
- successful submission gives toast
- failed submission gives useful toast
- repeated submission while pending is prevented

### Responsive

Manually check representative widths around:

```text
1440px
1024px
768px
430px
375px
```

Do not rely exclusively on Tailwind breakpoints without inspecting the actual result.

### Quality

Run:

```bash
npm run build
```

and any configured linting.

Resolve actual errors and warnings caused by the rebuild.

Do not repeatedly run full production builds after every minor visual change. Use builds at meaningful verification points.

---

# 48. Final Constraint

Treat this as a deliberate redesign, not a patching exercise.

You have permission to substantially rewrite the application.

Preserve the underlying Spotify capability and useful existing integrations, but design the new architecture around the site's current purpose:

**an evergreen, immersive Slumbernaut artist experience that automatically reflects the Spotify catalogue and converts visitors into listeners.**

When implementation details are ambiguous, choose the solution that produces:

1. the cleanest user experience,
2. the strongest visual hierarchy,
3. the simplest maintainable architecture,
4. the least manual content maintenance,
5. and the most reliable responsive behaviour.

Do not stop to ask for approval over minor design or implementation decisions that can reasonably be resolved using these principles.