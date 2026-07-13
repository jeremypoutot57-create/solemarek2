import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { merci } from "@/content/shared";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Demande envoyée | Solémarek",
  robots: { index: false, follow: false },
};

// Dedicated success route: the trackable conversion event lives here.
export default async function MerciPage({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const { src } = await searchParams;
  const copy = src === "chauffage" ? merci.chauffage : merci.depannage;

  return (
    <section className={`${container} py-24 text-center`}>
      <h1 className="font-display text-h1 text-ink-900">{copy.h1}</h1>
      <p className="mx-auto mt-6 max-w-measure text-body text-ink-700">{copy.body}</p>
      <p className="mt-10">
        <Link href="/" className="font-semibold text-ink-900 underline underline-offset-4">{copy.back}</Link>
      </p>
      <Script id="conv" strategy="afterInteractive">
        {`window.plausible && window.plausible('conversion_complete', { props: { src: '${src === "chauffage" ? "chauffage" : "depannage"}' } })`}
      </Script>
    </section>
  );
}
