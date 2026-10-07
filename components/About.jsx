import Image from "next/image";
import aboutArt from "../assets/main.png";
import Container from "./ui/Container";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border overflow-x-hidden py-16 md:py-0"
      aria-labelledby="about-heading"
    >
      <Container className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="relative h-[230px] sm:h-[400px] lg:h-[550px] w-full overflow-hidden bg-transparent md:order-2  md:w-[calc(100%+max(3rem,calc((100vw-80rem)/2+3rem)))]">
          <Image
            src={aboutArt}
            alt="A lone astronaut beneath a warm light in a dark landscape"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="about-image-mask object-cover object-bottom"
          />
        </Reveal>
        <div className="md:order-1">
          <p className="mb-3 font-mono text-xs uppercase text-accent-tertiary">
            About
          </p>
          <h2
            id="about-heading"
            className="font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl"
          >
            A little further out.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground-muted">
            Slumbernaut is an anonymous psychedelic indie-folk project, written, performed and produced independently. Drawing on nature, changing seasons and introspection, the music blends acoustic songwriting with layered instrumentation and psychedelia.
          </p>
        </div>
      </Container>
    </section>
  );
}
