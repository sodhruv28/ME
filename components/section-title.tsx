export function SectionTitle({ background, title, centered = false }: { background: string; title: string; centered?: boolean }) {
  return (
    <div className={`reference-heading ${centered ? "heading-centered" : ""}`} data-reveal>
      <span className="heading-watermark" aria-hidden="true">{background}</span>
      <h2>/{title}</h2>
    </div>
  );
}
