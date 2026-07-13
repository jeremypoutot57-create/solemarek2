"use client";

// Dépannage form — five fields, none removable without losing routing ability.
// No CAPTCHA. Submit never disabled-until-valid: validation happens on submit.

import { useActionState, useEffect, useRef, useState } from "react";
import { submitDepannage, type ActionState } from "@/app/actions";
import { formDepannage } from "@/content/shared";
import { zone } from "@/content/home";
import { track } from "./Analytics";
import { Field, inputCls } from "./Field";
import SectionHeading from "./SectionHeading";
import { container, section } from "./ui";

const initial: ActionState = { ok: true };

export default function LeadForm() {
  const [state, formAction, pending] = useActionState(submitDepannage, initial);
  const [t, setT] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => setT(Date.now()), []);

  function onFirstFocus() {
    if (!startedRef.current) {
      startedRef.current = true;
      track("form_start");
    }
  }

  function onAbandon(e: React.FocusEvent<HTMLElement>) {
    const el = e.target as HTMLInputElement;
    if (el.name && "value" in el && el.value === "") track("form_field_abandon", { field: el.name });
  }

  const err = state.errors ?? {};

  return (
    <section id="demande" className={`${section} border-t border-ink-100 bg-paper-0`}>
      <div className={container}>
        <SectionHeading kicker="Par écrit" title={formDepannage.h2} />
        <form action={formAction} onFocus={onFirstFocus} onSubmit={() => track("form_submit")} className="mt-8 max-w-xl space-y-6" noValidate>
          <Field label={formDepannage.fields.problem.label} helper={formDepannage.fields.problem.helper} error={err.problem} htmlFor="problem">
            <textarea id="problem" name="problem" rows={3} required aria-invalid={!!err.problem} onBlur={onAbandon} className={inputCls} />
          </Field>

          <Field label={formDepannage.fields.photos.label} helper={formDepannage.fields.photos.helper} error={err.photos} htmlFor="photos">
            <input id="photos" name="photos" type="file" accept="image/*" multiple className="block w-full rounded-control border border-dashed border-ink-100 bg-paper-0 px-4 py-3 text-caption text-ink-700" />
          </Field>

          <Field label={formDepannage.fields.quartier.label} error={err.quartier} htmlFor="quartier">
            <select id="quartier" name="quartier" required aria-invalid={!!err.quartier} onBlur={onAbandon} className={inputCls} defaultValue="">
              <option value="" disabled>—</option>
              {zone.chips.map((c) => <option key={c} value={c}>{c}</option>)}
              <option value="Autre commune">Autre commune</option>
            </select>
          </Field>

          <fieldset>
            <legend className="text-caption font-semibold text-ink-900">{formDepannage.fields.urgency.label}</legend>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              {formDepannage.fields.urgency.options.map((o, i) => (
                <label key={o.value} className="flex min-h-[48px] flex-1 cursor-pointer items-center gap-2 rounded-control border border-ink-100 bg-paper-0 px-4 text-small has-[:checked]:border-ink-900 has-[:checked]:bg-ink-50">
                  <input type="radio" name="urgency" value={o.value} defaultChecked={i === 2} className="accent-[#1A2630]" />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>

          <Field label={formDepannage.fields.phone.label} helper={formDepannage.fields.phone.helper} error={err.phone} htmlFor="phone">
            <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={!!err.phone} onBlur={onAbandon} className={inputCls} />
          </Field>

          {/* Honeypot + timing — invisible to humans, fatal to bots */}
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <input type="hidden" name="_t" value={t} />
          <input type="hidden" name="classification" value="" />

          {err.form && <p className="text-caption text-danger-700" role="alert">{err.form}</p>}
          <p className="text-caption text-ink-500">{formDepannage.consent}</p>

          <button type="submit" disabled={pending} className="inline-flex min-h-[52px] items-center justify-center rounded-control border border-ink-900 bg-accent-400 px-6 py-3 font-semibold text-ink-900 transition-colors duration-150 hover:bg-accent-300 disabled:opacity-60">
            {pending ? "Envoi…" : formDepannage.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
