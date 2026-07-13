type Step = { h3: string; body: string };

// Functional numerals — this IS a sequence. Each step ends on its artifact.
export default function ProcessSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="mt-10 space-y-8">
      {steps.map((s, i) => (
        <li key={s.h3} className="flex gap-5">
          <span aria-hidden className="font-display text-h3 text-ink-500">{i + 1}</span>
          <div>
            <h3 className="font-display text-h3 text-ink-900">{s.h3}</h3>
            <p className="mt-2 max-w-measure text-body text-ink-700">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
