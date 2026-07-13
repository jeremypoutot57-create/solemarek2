type Props = { quote: string; attribution: string };

// Stars are ink, not yellow — the accent is reserved for the commitment.
export default function ReviewCard({ quote, attribution }: Props) {
  return (
    <figure className="flex flex-col rounded-card border border-ink-100 bg-paper-0 p-6">
      <p aria-hidden className="tracking-[0.2em] text-ink-900">★★★★★</p>
      <span className="sr-only">5 sur 5</span>
      <blockquote className="mt-3 flex-1 text-small text-ink-700">« {quote} »</blockquote>
      <figcaption className="mt-4 text-caption text-ink-500">{attribution}</figcaption>
    </figure>
  );
}
