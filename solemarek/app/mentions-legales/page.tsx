import type { Metadata } from "next";
import { legal, site } from "@/content/site";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Mentions légales | Solémarek" };

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="border-b border-ink-100 py-4">
    <dt className="text-caption font-semibold uppercase tracking-wide text-ink-500">{label}</dt>
    <dd className="mt-1 text-small text-ink-900">{value}</dd>
  </div>
);

export default function MentionsLegalesPage() {
  const e = legal.editeur;
  return (
    <section className={`${container} py-16 md:py-24`}>
      <h1 className="font-display text-h1 text-ink-900">Mentions légales</h1>
      <dl className="mt-10 max-w-2xl">
        <Row label="Éditeur du site" value={`${e.denomination} — ${e.forme}`} />
        <Row label="Siège social" value={e.siege} />
        <Row label="Immatriculation" value={`SIREN ${e.siren} — ${e.rcs} — TVA ${e.tva}`} />
        <Row label="Activité" value={e.activite} />
        <Row label="Directeur de la publication" value={e.directeurPublication} />
        <Row label="Contact" value={`${site.phone.display} — ${site.email}`} />
        <Row label="Hébergeur" value={legal.hebergeur} />
        <Row label="Assurance professionnelle" value={legal.assurance} />
        <Row label="Médiation de la consommation" value={legal.mediateur} />
      </dl>
      <p className="mt-10 max-w-measure text-small text-ink-700">{legal.analytics}</p>
    </section>
  );
}
