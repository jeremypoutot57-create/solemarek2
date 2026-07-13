// content/site.ts — entity, NAP, footer, legal. [LOCK] fields stop the build until supplied.

export const site = {
  brand: "Solémarek.",
  tagline: "Plombier-chauffagiste à Arras", // caption
  phone: { display: "07 43 60 72 40", href: "tel:+33743607240", ariaLabel: "Appeler Solémarek au 07 43 60 72 40" },
  email: "contact@solemarek.fr",
  address: { street: "70 rue d'Amiens", zip: "62000", city: "Arras" },
  hours: {
    display: "Du lundi au samedi, 8 h – 19 h", // caption
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:00",
  },
  video: { url: "https://player.mediadelivery.net/embed/602292/60b6c950-0a68-4892-bfd1-0c676617e09b?autoplay=false&loop=false&muted=false&preload=true", poster: "/video-poster.jpg" },
  booking: {
    depannage: "https://cal.com/solemarek/30min",
    entretien: "https://cal.com/solemarek/entretien-chaudiere",
    root: "https://cal.com/solemarek",
  },
  gbp: {
    ratingValue: "5",
    reviewCount: "18",
    label: "5/5 sur Google — 18 avis", // caption
    linkLabel: "Voir les 18 avis sur Google →", // cta
    url: "[LOCK — URL publique de la fiche Google Business (lien Maps), à coller telle quelle.]",
  },
  social: { facebook: "https://www.facebook.com/profile.php?id=61578370383492" }, // one social link max (referrer path)
} as const;

export const footer = {
  nap: "Solémarek. — Plombier-chauffagiste · 70 rue d'Amiens, 62000 Arras · 07 43 60 72 40", // caption
  legalLine: "SAS au capital de 2 500 € · SIREN 989 986 633 · RCS Arras · TVA FR40989986633", // legal
  links: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "CGV", href: "/cgv" },
    { label: "Confidentialité", href: "/confidentialite" },
  ],
} as const;

export const legal = {
  editeur: {
    denomination: "SOLÉMAREK.",
    forme: "Société par actions simplifiée (SAS) au capital de 2 500,00 €",
    siren: "989 986 633",
    rcs: "RCS Arras",
    tva: "FR40989986633",
    siege: "70 rue d'Amiens, 62000 Arras",
    activite: "Travaux d'installation d'eau et de gaz en tous locaux (APE 43.22A) — activité artisanale réglementée",
    directeurPublication: "Timon Lefranc, pour Mother and D., président de SOLÉMAREK.",
  },
  hebergeur: "HOSTINGER operations, UAB — Švitrigailos str. 34, 03230 Vilnius, Lituanie — +370 645 03378 — www.hostinger.fr",
  assurance: "Assurance de responsabilité décennale obligatoire (art. L241-1 C. assurances) : Gan Assurances — SA au capital de 216 033 700 €, RCS Paris 542 063 797, 8-10 rue d'Astorg, 75008 Paris — contrat n° 320746142000, période de validité du 01/01/2026 au 31/12/2026. Couverture géographique : travaux réalisés en France métropolitaine et d'outre-mer. Agence : Vincent Machard, 19 rue Baudimont, 62000 Arras.",
  mediateur: "CM2C — Centre de la Médiation de la Consommation de Conciliateurs de Justice, 49 rue de Ponthieu, 75008 Paris — www.cm2c.net — contact@cm2c.net. Le consommateur peut saisir gratuitement le médiateur après réclamation écrite préalable restée sans réponse satisfaisante (art. L612-1 C. conso).",
  analytics: "Ce site n'utilise aucun cookie et ne dépose aucun traceur publicitaire. La mesure d'audience est anonyme, sans cookie — c'est pourquoi il n'y a pas de bandeau à accepter.", // body
  rgpdPurpose: "Les informations envoyées via les formulaires servent uniquement à traiter votre demande d'intervention ou de devis. Elles ne sont ni revendues, ni utilisées pour de la publicité.", // body
  rgpdRetention: "[LOCK — durée de conservation des demandes (recommandation : 3 ans après le dernier contact). À valider.]",
} as const;
