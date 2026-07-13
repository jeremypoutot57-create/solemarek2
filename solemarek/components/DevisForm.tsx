"use client";

// Chauffage/projet form — richer fields tolerated: this is a considered purchase.

import { useActionState, useEffect, useRef, useState } from "react";
import { submitChauffageDevis, type ActionState } from "@/app/actions";
import { formChauffage } from "@/content/shared";
import { track } from "./Analytics";
import { Field, inputCls } from "./Field";
import SectionHeading from "./SectionHeading";
import { container, section } from "./ui";

const initial: ActionState = { ok: true };

export default function DevisForm() {
  const [state, formAction, pending] = useActionState(submitChauffageDevis, initial);
  const [t, setT] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => setT(Date.now()), []);

  function onFirstFocus() {
    if (!startedRef.current) {
      startedRef.current = true;
      track("form_start", { form: "chauffage" });
    }
  }

  const err = state.errors ?? {};

  return (
    <section id="devis" className={`${section} border-t border-ink-100 bg-paper-0`}>
      <div className={container}>
        <SectionHeading kicker="Par écrit" title={formChauffage.h2} />
        <form action={formAction} onFocus={onFirstFocus} onSubmit={() => track("form_submit", { form: "chauffage" })} className="mt-8 max-w-xl space-y-6" noValidate>
          <Field label={formChauffage.fields.projet.label} error={err.projet} htmlFor="projet">
            <select id="projet" name="projet" required className={inputCls} defaultValue="">
              <option value="" disabled>—</option>
              {formChauffage.fields.projet.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>

          <Field label={formChauffage.fields.description.label} helper={formChauffage.fields.description.helper} error={err.description} htmlFor="description">
            <textarea id="description" name="description" rows={4} required aria-invalid={!!err.description} className={inputCls} />
          </Field>

          <Field label={formChauffage.fields.photos.label} helper={formChauffage.fields.photos.helper} htmlFor="photos-devis">
            <input id="photos-devis" name="photos" type="file" accept="image/*" multiple className="block w-full rounded-control border border-dashed border-ink-100 bg-paper-0 px-4 py-3 text-caption text-ink-700" />
          </Field>

          <Field label={formChauffage.fields.commune.label} error={err.commune} htmlFor="commune">
            <input id="commune" name="commune" type="text" required aria-invalid={!!err.commune} className={inputCls} />
          </Field>

          <Field label={formChauffage.fields.phone.label} helper={formChauffage.fields.phone.helper} error={err.phone} htmlFor="phone-devis">
            <input id="phone-devis" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={!!err.phone} className={inputCls} />
          </Field>

          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <input type="hidden" name="_t" value={t} />

          {err.form && <p className="text-caption text-danger-700" role="alert">{err.form}</p>}
          <p className="text-caption text-ink-500">{formChauffage.consent}</p>

          <button type="submit" disabled={pending} className="inline-flex min-h-[52px] items-center justify-center rounded-control border border-ink-900 bg-accent-400 px-6 py-3 font-semibold text-ink-900 transition-colors duration-150 hover:bg-accent-300 disabled:opacity-60">
            {pending ? "Envoi…" : formChauffage.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
