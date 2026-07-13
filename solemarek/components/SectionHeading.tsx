export default function SectionHeading({ kicker, title, center = false }: { kicker: string; title: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-overline uppercase text-ink-500">{kicker}</p>
      <h2 className="mt-2 font-display text-h2 text-ink-900">{title}</h2>
    </div>
  );
}
