import type { Metadata } from "next";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Conditions générales de vente | Solémarek" };

// Structured skeleton reflecting the published mechanism. Full legal review is a
// [LOCK — relecture juridique des CGV avant mise en ligne. Do NOT ship unreviewed.]
const articles: { h: string; p: string }[] = [
  {
    h: "Article 1 — Objet et champ",
    p: "Les présentes conditions régissent les prestations de dépannage, d'entretien et d'installation de plomberie, chauffage et sanitaire réalisées par SOLÉMAREK., SAS au capital de 2 500 €, SIREN 989 986 633, RCS Arras, auprès de clients particuliers et professionnels.",
  },
  {
    h: "Article 2 — Forfait dépannage à 89 € TTC",
    p: "Le forfait comprend le déplacement dans la zone Arras et 5 km, le diagnostic sur place, jusqu'à 30 minutes de main-d'œuvre ainsi que les petites pièces et consommables. Toute prestation excédant ce périmètre fait l'objet d'un devis soumis à l'accord exprès du client avant poursuite des travaux.",
  },
  {
    h: "Article 3 — Entretien annuel chaudière à 129 € TTC",
    p: "La prestation comprend le contrôle, le nettoyage, les réglages et la remise d'une attestation d'entretien conforme aux exigences des assureurs.",
  },
  {
    h: "Article 4 — Devis",
    p: "Tout travail hors forfait est précédé d'un devis détaillé. Aucune prestation supplémentaire n'est facturée sans acceptation préalable du client.",
  },
  {
    h: "Article 5 — Prix et paiement",
    p: "Les prix s'entendent toutes taxes comprises. Le paiement intervient après réalisation de la prestation. Moyens de paiement acceptés : [LOCK — CB, virement, espèces ? À confirmer. Do NOT invent.]",
  },
  {
    h: "Article 6 — Garantie",
    p: "Les interventions sont garanties six mois, mention portée sur la facture, sans préjudice des garanties légales de conformité et des vices cachés. Périmètre pièces / main-d'œuvre : [LOCK — à confirmer avant publication.]",
  },
  {
    h: "Article 7 — Droit de rétractation",
    p: "Pour les contrats conclus hors établissement, le client consommateur dispose d'un délai de rétractation de quatorze jours (art. L221-18 C. conso). En cas d'urgence, le client peut demander une exécution immédiate ; les travaux d'entretien ou de réparation urgents réalisés à sa demande expresse sont exclus du droit de rétractation dans les conditions de l'article L221-28.",
  },
  {
    h: "Article 8 — Médiation",
    p: "Conformément à l'article L612-1 du Code de la consommation, après réclamation écrite préalable auprès de SOLÉMAREK. restée sans réponse satisfaisante, le client consommateur peut recourir gratuitement au médiateur de la consommation : CM2C — Centre de la Médiation de la Consommation de Conciliateurs de Justice, 49 rue de Ponthieu, 75008 Paris — www.cm2c.net.",
  },
];

export default function CgvPage() {
  return (
    <section className={`${container} py-16 md:py-24`}>
      <h1 className="font-display text-h1 text-ink-900">Conditions générales de vente</h1>
      <div className="mt-10 max-w-2xl space-y-8">
        {articles.map((a) => (
          <article key={a.h}>
            <h2 className="font-display text-h3 text-ink-900">{a.h}</h2>
            <p className="mt-2 text-small text-ink-700">{a.p}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
