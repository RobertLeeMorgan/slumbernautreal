import { FaSpotify } from "react-icons/fa";
import { platformLinks } from "../data/links";

const navigation = [
  ["Music", "#music"],
  ["Albums", "#albums"],
  ["Merch", "#merch"],
  ["About", "#about"],
];

export default function SiteHeader() {
  const spotify = platformLinks[0];

  return (
    <header className="absolute inset-x-0 top-0 z-20 px-5 pt-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a
          href="#top"
          className="font-[var(--font-space-grotesk)] text-sm font-semibold sm:text-base"
        >
          SLUMBERNAUT
        </a>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigation.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-foreground-muted transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
          <a
            href={spotify.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border-strong px-4 text-sm transition-colors hover:border-spotify hover:text-spotify"
          >
            <FaSpotify aria-hidden="true" /> Spotify
          </a>
        </nav>
        <details className="relative md:hidden">
          <summary className="flex min-h-10 cursor-pointer list-none items-center rounded-full border border-border-strong px-4 text-sm marker:hidden">
            Menu
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-12 z-30 grid min-w-40 gap-1 rounded bg-surface p-2 shadow-xl"
          >
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded px-3 py-2 text-sm text-foreground-muted hover:bg-surface-soft hover:text-foreground"
              >
                {label}
              </a>
            ))}
            <a
              href={spotify.href}
              target="_blank"
              rel="noreferrer"
              className="rounded px-3 py-2 text-sm text-spotify"
            >
              Spotify
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
