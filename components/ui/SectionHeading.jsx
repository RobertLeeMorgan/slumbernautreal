export default function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase text-accent-tertiary">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-[var(--font-space-grotesk)] text-3xl font-medium sm:text-4xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 leading-relaxed text-foreground-muted">
          {description}
        </p>
      )}
    </div>
  );
}
