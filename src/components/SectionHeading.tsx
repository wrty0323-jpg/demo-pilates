export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow" lang="en">{eyebrow}</p>
      <h2 id={id} className="section-title">{title}</h2>
    </div>
  );
}
