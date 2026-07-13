// content/shared.ts — forms, /merci, metadata. Profile C forms: every removed field
// is a recovered conversion.

export const formDepannage = {
  h2: "Décrivez le souci.",
  fields: {
    problem: { label: "Le souci, en deux lignes", helper: "Ce que vous voyez, depuis quand." },
    photos: { label: "Photos (facultatif)", helper: "Une photo vaut souvent un devis plus rapide." },
    quartier: { label: "Quartier ou commune" },
    urgency: {
      label: "C'est pour quand ?",
      options: [
        { value: "sous_2h", label: "Maintenant" },
        { value: "sous_24h", label: "Sous 24 h" },
        { value: "normal", label: "Cette semaine" },
      ],
    },
    phone: { label: "Votre téléphone", helper: "On rappelle. On n'envoie pas de pub." },
  },
  consent: "Vos coordonnées servent uniquement à traiter votre demande — détails dans la politique de confidentialité.", // legal
  submit: "Envoyer ma demande →",
} as const;

export const formChauffage = {
  h2: "Décrivez le projet.",
  fields: {
    projet: {
      label: "Le projet",
      options: [
        { value: "remplacement_chaudiere", label: "Remplacement de chaudière" },
        { value: "chauffe_eau", label: "Chauffe-eau" },
        { value: "sdb", label: "Salle de bains" },
        { value: "autre", label: "Autre" },
      ],
    },
    description: { label: "En quelques lignes", helper: "L'existant, l'envie, la contrainte." },
    photos: { label: "Photos (recommandé)", helper: "L'installation actuelle, la pièce, le compteur." },
    commune: { label: "Commune" },
    phone: { label: "Votre téléphone", helper: "On rappelle. On n'envoie pas de pub." },
  },
  consent: "Vos coordonnées servent uniquement à traiter votre demande — détails dans la politique de confidentialité.", // legal
  submit: "Demander mon devis →",
} as const;

export const formErrors = {
  problemTooShort: "Décrivez le souci en quelques mots — 10 caractères minimum.",
  phoneInvalid: "Ce numéro ne semble pas complet : vérifiez les 10 chiffres.",
  quartierMissing: "Indiquez le quartier ou la commune — c'est ce qui permet de confirmer le forfait.",
  photoTooLarge: "Cette photo dépasse 5 Mo. Reprenez-la en qualité normale, ça suffit largement.",
  genericServer: "L'envoi n'est pas passé. Réessayez — ou appelez le 07 43 60 72 40, c'est encore plus direct.",
} as const;

export const merci = {
  depannage: {
    h1: "C'est noté.",
    body: "Votre demande est partie. On vous rappelle au numéro laissé — gardez le téléphone à portée. Si l'eau coule en attendant : coupez l'arrivée au compteur, ça arrête le dégât.",
    back: "Retour à l'accueil",
  },
  chauffage: {
    h1: "C'est noté.",
    body: "Votre demande de devis est partie. On revient vers vous rapidement — soit avec le chiffrage, soit avec les deux ou trois questions qui le rendent juste.",
    back: "Retour à l'accueil",
  },
} as const;

export const meta = {
  home: {
    title: "Plombier à Arras — Dépannage 89 € TTC | Solémarek", // 48 chars ≤ 60
    description:
      "Fuite, WC, chauffe-eau : dépannage à Arras et 5 km. 89 € TTC annoncés avant, payés après, garantie 6 mois. Entretien chaudière 129 €. Avis Google 5/5.", // ≤ 155 — leads with price + zone: this string IS node A1 of the conversion path
  },
  chauffage: {
    title: "Chauffagiste à Arras — Remplacement & devis | Solémarek", // 55 chars
    description:
      "Remplacement de chaudière, chauffe-eau, salle de bains à Arras. Devis ligne à ligne : matériel référencé, pose chiffrée, zéro surprise en fin de chantier.",
  },
  merci: { title: "Demande envoyée | Solémarek", robots: "noindex" },
  mentionsLegales: { title: "Mentions légales | Solémarek" },
  cgv: { title: "Conditions générales de vente | Solémarek" },
  confidentialite: { title: "Politique de confidentialité | Solémarek" },
} as const;
