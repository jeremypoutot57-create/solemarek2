import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Mirror from "@/components/Mirror";
import MechanismChain from "@/components/MechanismChain";
import PriceCard from "@/components/PriceCard";
import PreChiffrage from "@/components/PreChiffrage";
import ProcessSteps from "@/components/ProcessSteps";
import ZoneCoverage from "@/components/ZoneCoverage";
import ReviewCard from "@/components/ReviewCard";
import VideoFacade from "@/components/VideoFacade";
import Disclosure from "@/components/Disclosure";
import LeadForm from "@/components/LeadForm";
import CTASection from "@/components/CTASection";
import StickyMobileBar from "@/components/StickyMobileBar";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { container, section } from "@/components/ui";
import { offers, process, reviews, objections, scope, faq, finalCta } from "@/content/home";
import { site } from "@/content/site";
import { meta } from "@/content/shared";
import { isLocked } from "@/lib/locks";

export const metadata: Metadata = {
  title: meta.home.title,
  description: meta.home.description,
};

const faqVisible = faq.items.filter((i) => !isLocked(i.a));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "Solémarek.",
    url: "https://www.solemarek.com",
    telephone: "+33743607240",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressCountry: "FR",
    },
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    }],
    priceRange: "€€",
    areaServed: ["Arras", "Achicourt", "Beaurains", "Dainville", "Sainte-Catherine", "Saint-Laurent-Blangy"],
    sameAs: [site.social.facebook],
    aggregateRating: { "@type": "AggregateRating", ratingValue: site.gbp.ratingValue, reviewCount: site.gbp.reviewCount },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Dépannage plomberie",
    provider: { "@type": "Plumber", name: "Solémarek." },
    areaServed: "Arras et 5 km",
    offers: { "@type": "Offer", price: "89", priceCurrency: "EUR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Entretien annuel chaudière",
    provider: { "@type": "Plumber", name: "Solémarek." },
    areaServed: "Arras et 5 km",
    offers: { "@type": "Offer", price: "129", priceCurrency: "EUR" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqVisible.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      {jsonLd.map((d, i) => <JsonLd key={i} data={d} />)}

      <Hero />
      <TrustStrip />
      <Mirror />
      <MechanismChain />

      {/* Offers — let A and B buyers self-select and act without reading anything else */}
      <section id="tarifs" className={`${section} ${container}`}>
        <SectionHeading kicker={offers.overline} title={offers.h2} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <PriceCard
            h3={offers.cards[0].h3}
            price={offers.cards[0].etiquette}
            includes={offers.cards[0].includes}
            cta={offers.cards[0].cta}
            href={site.booking.depannage}
            caption={offers.cards[0].caption}
            trackProp="card_depannage"
          />
          <PriceCard
            id="entretien"
            h3={offers.cards[1].h3}
            price={offers.cards[1].etiquette}
            includes={offers.cards[1].includes}
            cta={offers.cards[1].cta}
            href={site.booking.entretien}
            caption={offers.cards[1].caption}
            trackProp="card_entretien"
          />
        </div>
      </section>

      <PreChiffrage />

      {/* Process — each step ends on its artifact: proof the mechanism is real */}
      <section className={`${section} ${container}`}>
        <SectionHeading kicker={process.overline} title={process.h2} />
        <ProcessSteps steps={process.steps} />
      </section>

      <ZoneCoverage />

      {/* Reviews — the referrer's primary checkpoint */}
      <section id="avis" className={`${section} border-y border-ink-100 bg-paper-0`} data-track-view="reviews_view">
        <div className={container}>
          <SectionHeading kicker={reviews.overline} title={reviews.h2} />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.items.map((r) => (
              <ReviewCard key={r.attribution} quote={r.quote} attribution={r.attribution} />
            ))}
          </div>
          {!isLocked(site.gbp.url) && (
            <p className="mt-8">
              <a href={site.gbp.url} rel="noopener" className="font-semibold text-ink-900 underline underline-offset-4">
                {site.gbp.linkLabel}
              </a>
            </p>
          )}
        </div>
      </section>

      {/* Video — faces for the visitor who needs a human before calling */}
      {!isLocked(site.video.url) && (
        <section className={`${section} ${container}`}>
          <div className="max-w-2xl">
            <VideoFacade url={site.video.url} poster={site.video.poster} />
          </div>
        </section>
      )}

      {/* Objections — first two open by default: objections are content, not furniture */}
      <section className={`${section} ${container}`} data-track-view="objection_view">
        <SectionHeading kicker={objections.overline} title={objections.h2} />
        <div className="mt-8 max-w-2xl">
          {objections.items.map((o, i) => (
            <Disclosure key={o.q} q={o.q} a={o.a} defaultOpen={i < 2} />
          ))}
        </div>
      </section>

      {/* Honest scope — the only claim no visitor can suspect */}
      <section className={`${section} border-y border-ink-100 bg-paper-0`} data-track-view="scope_view">
        <div className={container}>
          <SectionHeading kicker={scope.overline} title={scope.h2} />
          <ul className="mt-8 max-w-measure space-y-4 text-body text-ink-700">
            {scope.items.map((item) => (
              <li key={item} className="flex gap-3"><span aria-hidden>—</span>{item}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-measure text-body font-medium text-ink-900">{scope.closing}</p>
        </div>
      </section>

      {/* FAQ — feeds the FAQPage schema; [LOCK]-carrying items are filtered until resolved */}
      <section id="faq" className={`${section} ${container}`}>
        <SectionHeading kicker={faq.overline} title={faq.h2} />
        <div className="mt-8 max-w-2xl">
          {faqVisible.map((i) => <Disclosure key={i.q} q={i.q} a={i.a} />)}
        </div>
      </section>

      <LeadForm />

      <CTASection
        h2={finalCta.h2}
        body={finalCta.body}
        ctaPrimary={finalCta.ctaPrimary}
        ctaHref={site.booking.depannage}
        trackProp="final"
      />

      <StickyMobileBar />
      {/* Bottom padding so the sticky bar never covers the footer legals on mobile */}
      <div aria-hidden className="h-16 md:hidden" />
    </>
  );
}
