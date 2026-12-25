/** A section's title on a full-width silver bar. */
export default function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="head" data-reveal="wipe">
      <div className="wrap">
        <h2 id={id}>{title}</h2>
        {note && <span>{note}</span>}
      </div>
    </div>
  );
}
