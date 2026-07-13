// Native <details>/<summary>: free semantics, free keyboard, zero JS.
export default function Disclosure({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-ink-100 py-4">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-small font-semibold text-ink-900">
        {q}
        <span aria-hidden className="mt-0.5 text-ink-500 group-open:hidden">+</span>
        <span aria-hidden className="mt-0.5 hidden text-ink-500 group-open:inline">−</span>
      </summary>
      <p className="mt-3 max-w-measure text-small text-ink-700">{a}</p>
    </details>
  );
}
