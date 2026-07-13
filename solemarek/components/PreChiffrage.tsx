"use client";

// The island. A product, not a widget: 3 questions, <60 s, no email wall,
// state in React only — dies with the tab (C2.7).

import { useState } from "react";
import { classify, type Classification, type ProblemType, type Urgency, type Zone } from "@/lib/classify";
import { intro, questions, results, a11y } from "@/content/prechiffrage";
import { site } from "@/content/site";
import { track } from "./Analytics";
import SectionHeading from "./SectionHeading";
import { container, section } from "./ui";

type Answers = { problem?: ProblemType; zone?: Zone; urgency?: Urgency };

const resultTone: Record<Classification, string> = {
  COVERED_89: "bg-success-50 text-success-800",
  QUOTE_EXPRESS: "bg-ink-50 text-ink-900",
  EMERGENCY_CALL: "bg-danger-50 text-danger-800",
};

export default function PreChiffrage() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const done = answers.problem && answers.zone && answers.urgency;
  const classification: Classification | null = done
    ? classify(answers.problem!, answers.zone!, answers.urgency!)
    : null;

  function pick(id: string, value: string) {
    const next = { ...answers, [id]: value } as Answers;
    setAnswers(next);
    track(`tool_q${step + 1}_complete`);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      const c = classify(next.problem!, next.zone!, next.urgency!);
      track("tool_result", { classification: c });
    }
  }

  function reset() {
    setAnswers({});
    setStep(0);
  }

  return (
    <section id="pre-chiffrage" className={`${section} border-y border-ink-100 bg-paper-0`}>
      <div className={container}>
        <SectionHeading kicker={intro.overline} title={intro.h2} />
        <p className="mt-4 max-w-measure text-body text-ink-700">{intro.subhead}</p>

        <div className="mt-8 max-w-xl rounded-card border border-ink-100 bg-paper-0 p-6 md:p-8">
          {!started && (
            <button
              type="button"
              onClick={() => { setStarted(true); track("tool_start"); }}
              className="inline-flex min-h-[52px] items-center justify-center rounded-control border border-ink-900 bg-accent-400 px-6 py-3 font-semibold text-ink-900 transition-colors duration-150 hover:bg-accent-300"
            >
              {intro.start}
            </button>
          )}

          {started && !classification && (
            <div role="radiogroup" aria-labelledby="pc-question">
              <p className="sr-only">{a11y.progressLabel.replace("{n}", String(step + 1))}</p>
              <div aria-hidden className="mb-5 flex gap-2">
                {questions.map((_, i) => (
                  <span key={i} className={`h-2 w-2 rounded-full ${i <= step ? "bg-ink-900" : "bg-ink-100"}`} />
                ))}
              </div>
              <h3 id="pc-question" className="font-display text-h3 text-ink-900">{questions[step].h3}</h3>
              <div className="mt-5 flex flex-col gap-3">
                {questions[step].options.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    role="radio"
                    aria-checked="false"
                    onClick={() => pick(questions[step].id, o.value)}
                    className="min-h-[56px] rounded-control border border-ink-100 bg-paper-0 px-5 py-3 text-left text-small font-medium text-ink-900 transition-colors duration-150 hover:bg-ink-50"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button type="button" onClick={() => setStep(step - 1)} className="mt-5 text-caption text-ink-500 underline-offset-4 hover:underline">
                  {a11y.back}
                </button>
              )}
            </div>
          )}

          {classification && (
            <div aria-live="polite">
              <span className="sr-only">{a11y.resultAnnounce}</span>
              <div className={`rounded-card p-5 ${resultTone[classification]}`}>
                <p className="text-overline uppercase">{results[classification].overline}</p>
                <h3 className="mt-2 font-display text-h3">{results[classification].h3}</h3>
                <p className="mt-3 text-small">{results[classification].body}</p>
              </div>
              <a
                href={
                  classification === "COVERED_89" ? site.booking.depannage
                  : classification === "QUOTE_EXPRESS" ? "#demande"
                  : site.phone.href
                }
                data-track={classification === "EMERGENCY_CALL" ? "tel_tap" : "booking_click"}
                data-track-prop="tool_result"
                className="mt-5 inline-flex min-h-[52px] items-center justify-center rounded-control border border-ink-900 bg-accent-400 px-6 py-3 font-semibold text-ink-900 transition-colors duration-150 hover:bg-accent-300"
              >
                {results[classification].cta}
              </a>
              <p className="mt-4">
                <button type="button" onClick={reset} className="text-caption text-ink-500 underline-offset-4 hover:underline">
                  Recommencer
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
