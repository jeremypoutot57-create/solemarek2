import type { Metadata } from "next";
import Link from "next/link";
import ReviewCard from "@/components/ReviewCard";
import ProcessSteps from "@/components/ProcessSteps";
import Disclosure from "@/components/Disclosure";
import DevisForm from "@/components/DevisForm";
import CTASection from "@/components/CTASection";
import StickyMobileBar from "@/components/StickyMobileBar";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { btnPrimary, container, section } from "@/components/ui";
import { hero, pricing, aides, process, proof, faq, finalCta } from "@/content/chauffage";
import { site } from "@/content/site";
import { meta } from "@/content/shared";
import { isLocked } from "@/lib/locks";

export const metadata: Metadata = {
  title: meta.chauffage.title,
  description: meta.chauffage.description,
};

const faqVisible = faq.items.filter((i) => !isLocked(i.a));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.solemarek.com" },
    { "@type": "ListItem", position: 2, name: "Installation & chauffage", item: "https://www.solemarek.com/installation-chauffage" },
  ],
};

export default function ChauffagePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero — project register: a planned decision, not a panic */}
      <section className={`${container} pb-16 pt-12 md:pb-24 md:pt-20`}>
        <p className="text-overline uppercase text-ink-500">{hero.overline}</p>
        <h1 className="mt-3 max-w-[24ch] font-display text-h1 text-ink-900">{hero.h1}</h1>
        <p className="mt-5 max-w-measure text-lead text-ink-700">{hero.subhead}</p>
        <div className="mt-6">
          <a href="#devis" data-track="hero_cta_click" data-track-prop="chauffage" className={btnPrimary}>{hero.ctaPrimary}</a>
        </div>
        <p className="mt-4 text-caption text-ink-500">{hero.reassurance}</p>
      </section>

      {/* Price transparency — the page's reason to exist */}
      <section className={`${section} border-y border-ink-100 bg-paper-0`}>
        <div className={container}>
          <SectionHeading kicker={pricing.overline} title={pricing.h2} />
          <p className="mt-5 max-w-measure text-body text-ink-700">{pricing.body}</p>
          <dl className="mt-8 max-w-2xl space-y-6">
            {pricing.items.map((it) => (
              <div key={it.label}>
                <dt className="text-caption font-semibold uppercase tracking-wide text-ink-900">{it.label}</dt>
                <dd className="mt-1 max-w-measure text-body text-ink-700">{it.body}</dd>
              </div>
            ))}
          </dl>
          {/* [LOCK 10] fourchettes slot — pricing.lockNote intentionally NOT rendered; check:locks keeps it loud */}
        </div>
      </section>

      {/* Aides — the regulatory constraint turned into a differentiator */}
      <section className={`${section} ${container}`}>
        <SectionHeading kicker={aides.overline} title={aides.h2} />
        <p className="mt-5 max-w-measure text-body text-ink-700">{aides.body}</p>
      </section>

      {/* Devis process */}
      <section className={`${section} border-y border-ink-100 bg-paper-0`}>
        <div className={container}>
          <SectionHeading kicker={process.overline} title={process.h2} />
          <ProcessSteps steps={process.steps} />
        </div>
      </section>

      {/* Proof — reviews only until LOCK 9 (real photos) resolves. No stock imagery, ever. */}
      <section className={`${section} ${container}`} data-track-view="reviews_view">
        <SectionHeading kicker={proof.overline} title={proof.h2} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {proof.items.map((r) => <ReviewCard key={r.attribution} quote={r.quote} attribution={r.attribution} />)}
        </div>
        {!isLocked(site.gbp.url) && (
          <p className="mt-8">
            <a href={site.gbp.url} rel="noopener" className="font-semibold text-ink-900 underline underline-offset-4">{proof.gbpCta}</a>
          </p>
        )}
      </section>

      {faqVisible.length > 0 && (
        <section className={`${section} border-t border-ink-100 bg-paper-0`}>
          <div className={container}>
            <SectionHeading kicker={faq.overline} title={faq.h2} />
            <div className="mt-8 max-w-2xl">
              {faqVisible.map((i) => <Disclosure key={i.q} q={i.q} a={i.a} />)}
            </div>
          </div>
        </section>
      )}

      <DevisForm />

      <CTASection h2={finalCta.h2} body={finalCta.body} ctaPrimary={finalCta.ctaPrimary} ctaHref="#devis" trackProp="chauffage_final" />

      <p className={`${container} pb-10 text-caption text-ink-500`}>
        Un dépannage plutôt qu&apos;un projet ? <Link href="/" className="underline underline-offset-4">Le forfait 89 € est ici</Link>.
      </p>

      <StickyMobileBar />
      <div aria-hidden className="h-16 md:hidden" />
    </>
  );
}
