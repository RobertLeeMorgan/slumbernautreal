import Image from "next/image";
import merchArt from "../assets/merch.png";
import MailingListForm from "./MailingListForm";
import Reveal from "./Reveal";

export default function Merch() {
  return (
    <section
      id="merch"
      className="scroll-mt-20 overflow-x-hidden border-t border-border py-16 md:py-0"
      aria-labelledby="merch-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12">
        <Reveal className="relative h-[250px] sm:h-[400px] lg:h-[550px]  w-full overflow-hidden bg-transparent md:ml-[calc(-1*max(3rem,calc((100vw-80rem)/2+3rem)))] md:w-[calc(100%+max(3rem,calc((100vw-80rem)/2+3rem)))]">
          <Image
            src={merchArt}
            alt="Slumbernaut merchandise and printed artwork"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="merch-image-mask object-cover"
          />
        </Reveal>

        <div>
          <p className="mb-3 font-mono text-xs uppercase text-accent-secondary">
            Merch / Coming soon
          </p>

          <h2
            id="merch-heading"
            className="font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl"
          >
            Something from this world, soon.
          </h2>

          <p className="mt-4 leading-relaxed text-foreground-muted">
            Get a note when Slumbernaut merch becomes available.
          </p>

          <MailingListForm />
        </div>
      </div>
    </section>
  );
}
