import type { Metadata } from "next";
import { legal, site } from "@/content/site";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Politique de confidentialité | Solémarek" };

export default function ConfidentialitePage() {
  return (
    <section className={`${container} py-16 md:py-24`}>
      <h1 className="font-display text-h1 text-ink-900">Politique de confidentialité</h1>
      <div className="mt-10 max-w-measure space-y-6 text-small text-ink-700">
        <p>{legal.rgpdPurpose}</p>
        <p>Durée de conservation : {legal.rgpdRetention}</p>
        <p>{legal.analytics}</p>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;effacement de vos données.
          Pour l&apos;exercer : {site.email}. Vous pouvez également saisir la CNIL (cnil.fr).
        </p>
        <p>
          Les photos transmises via les formulaires servent uniquement au diagnostic et au chiffrage
          de votre demande. Aucune photo de chantier n&apos;est publiée sans votre consentement écrit.
        </p>
      </div>
    </section>
  );
}
