import { hero } from "@/content/home";
import { site } from "@/content/site";
import { btnOutline, btnPrimary, container, etiquette } from "./ui";

// The acceptance test of the whole system: H1, Étiquette and both CTAs
// inside one 390 px viewport. Type is the hero — no image, ever.
export default function Hero() {
  return (
    <section className={`${container} pb-16 pt-12 md:pb-24 md:pt-20`}>
      <p className="text-overline uppercase text-ink-500">{hero.overline}</p>
      <h1 className="mt-3 max-w-[22ch] font-display text-display text-ink-900">{hero.h1}</h1>
      <p className="mt-5 max-w-measure text-lead text-ink-700">{hero.subhead}</p>
      <p className="mt-6"><span className={etiquette}>{hero.etiquette}</span></p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={site.booking.depannage} data-track="hero_cta_click" className={btnPrimary}>
          {hero.ctaPrimary}
        </a>
        <a href={site.phone.href} aria-label={site.phone.ariaLabel} data-track="tel_tap" data-track-prop="hero" className={btnOutline}>
          {hero.ctaPhone}
        </a>
      </div>
      <p className="mt-4 text-caption text-ink-500">{hero.reassurance}</p>
    </section>
  );
}
