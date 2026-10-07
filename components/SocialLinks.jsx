import { platformLinks } from "../data/links";

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex flex-wrap items-center gap-4 ${className}`}>
      {platformLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="grid size-10 place-items-center text-foreground-muted transition-colors hover:text-accent-primary"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
