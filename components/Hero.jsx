import Image from "next/image";
import { FaArrowDown, FaSpotify } from "react-icons/fa";
import heroArt from "../assets/hero.png";
import { platformLinks } from "../data/links";
import SiteHeader from "./SiteHeader";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[min(900px,100svh)] items-center overflow-hidden bg-background pb-20 pt-28 sm:pb-24"
    >
      <Image
        src={heroArt}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <p className="mb-4 font-mono text-xs uppercase text-accent-tertiary sm:text-sm">
          Circadian Rhythms and Spaced Out Sounds
        </p>
        <h1 className="w-full whitespace-nowrap font-[var(--font-space-grotesk)] text-[clamp(2rem,7.5vw,6rem)] font-light uppercase leading-none tracking-[0.18em]">
          Slumbernaut
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
          Psychedelic indie folk, drifting somewhere between earth and
          elsewhere.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 justify-center">
          <a
            href={platformLinks[0].href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-spotify px-6 font-semibold text-black transition-transform hover:-translate-y-0.5 focus-visible:outline-offset-4"
          >
            <FaSpotify aria-hidden="true" /> Listen on Spotify
          </a>
          <a
            href="#music"
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm text-foreground-muted transition-colors hover:text-foreground"
          >
            Explore music <FaArrowDown aria-hidden="true" className="text-xs" />
          </a>
        </div>
      </div>
      <span
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-primary/40 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
