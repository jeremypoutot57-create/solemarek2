"use client";

// Form primitives shared by both forms: label above, hairline input, inline error.
// Labels are always labels — never placeholders doing double duty.

import type { ReactNode } from "react";

export function Field({
  label, helper, error, htmlFor, children,
}: { label: string; helper?: string; error?: string; htmlFor: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-caption font-semibold text-ink-900">{label}</label>
      {helper && <p className="mt-1 text-caption text-ink-500">{helper}</p>}
      <div className="mt-2">{children}</div>
      {error && <p className="mt-2 text-caption text-danger-700" role="alert">{error}</p>}
    </div>
  );
}

export const inputCls =
  "w-full rounded-control border border-ink-100 bg-paper-0 px-4 py-3 text-small text-ink-900 min-h-[52px] aria-[invalid=true]:border-danger-700";
