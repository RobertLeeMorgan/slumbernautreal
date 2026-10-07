import Container from "./ui/Container";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#top"
          className="font-[var(--font-space-grotesk)] text-sm font-semibold"
        >
          SLUMBERNAUT
        </a>
        <SocialLinks />
        <p className="text-xs text-foreground-subtle">
          &copy; {new Date().getFullYear()} Slumbernaut
        </p>
      </Container>
    </footer>
  );
}
