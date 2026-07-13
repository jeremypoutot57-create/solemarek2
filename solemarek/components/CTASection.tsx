import { site } from "@/content/site";
import { btnOutline, btnPrimary, container, section } from "./ui";

type Props = { h2: string; body: string; ctaPrimary: string; ctaHref: string; trackProp: string };

// The final catch — same act, same labels as the hero. Never a new offer.
export default function CTASection({ h2, body, ctaPrimary, ctaHref, trackProp }: Props) {
  return (
    <section className={`${section} border-t border-ink-100 bg-paper-0`}>
      <div className={`${container} text-center`}>
        <h2 className="font-display text-h2 text-ink-900">{h2}</h2>
        <p className="mt-4 text-body text-ink-700">{body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={ctaHref} data-track="booking_click" data-track-prop={trackProp} className={btnPrimary}>{ctaPrimary}</a>
          <a href={site.phone.href} aria-label={site.phone.ariaLabel} data-track="tel_tap" data-track-prop={trackProp} className={btnOutline}>
            Appeler le {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
