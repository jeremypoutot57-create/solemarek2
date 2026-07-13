// content/prechiffrage.ts — the interactive tool. A product, not a widget.
// 3 questions, <60s, no email wall. Classification logic per SPEC §3.1.

export const intro = {
  overline: "Pré-chiffrage express",
  h2: "60 secondes pour savoir.",
  subhead: "Trois questions. Un prix ou un créneau. Aucun email demandé.",
  start: "Commencer →",
} as const;

export const questions = [
  {
    id: "problem",
    h3: "C'est quoi, le souci ?",
    options: [
      { value: "fuite_visible", label: "Une fuite visible" },
      { value: "wc_bouche", label: "WC ou évacuation bouchés" },
      { value: "chauffe_eau", label: "Chauffe-eau en panne" },
      { value: "chaudiere_panne", label: "Chaudière en panne" },
      { value: "robinetterie", label: "Robinet, chasse d'eau, mitigeur" },
      { value: "autre", label: "Autre chose" },
    ],
  },
  {
    id: "zone",
    h3: "Vous êtes où ?",
    options: [
      { value: "arras", label: "Arras" },
      { value: "limitrophe", label: "Achicourt, Beaurains, Dainville, Sainte-Catherine, Saint-Laurent-Blangy" },
      { value: "hors_zone", label: "Plus loin" },
    ],
  },
  {
    id: "urgency",
    h3: "C'est pour quand ?",
    options: [
      { value: "sous_2h", label: "Maintenant — c'est urgent" },
      { value: "sous_24h", label: "Sous 24 heures" },
      { value: "normal", label: "Cette semaine" },
    ],
  },
] as const;

export const results = {
  COVERED_89: {
    overline: "Couvert par le forfait",
    h3: "89 € TTC, tout compris.",
    body: "Déplacement, diagnostic, 30 minutes de main-d'œuvre et les petites pièces. Si le chantier dépasse, on s'arrête et on chiffre avant de continuer — la décision reste chez vous.",
    cta: "Choisir mon créneau →",
  },
  QUOTE_EXPRESS: {
    overline: "Devis express nécessaire",
    h3: "Ce souci se chiffre — sur photos ou sur place.",
    body: "Un chauffe-eau ou une chaudière ne se répare pas dans un forfait de 30 minutes : le prix dépend de la pièce. Décrivez le souci en deux lignes, ajoutez une photo si possible — vous recevez un chiffrage clair, ligne à ligne.",
    cta: "Demander mon devis →",
  },
  EMERGENCY_CALL: {
    overline: "Là, on ne réserve pas — on appelle",
    h3: "Appelez : on regarde ce qu'on peut faire aujourd'hui.",
    body: "Pour une urgence du jour, le téléphone est plus rapide que n'importe quel formulaire. En attendant : coupez l'arrivée d'eau au compteur, ça arrête le dégât.",
    cta: "Appeler le 07 43 60 72 40",
  },
} as const;

export const a11y = {
  progressLabel: "Question {n} sur 3", // screen-reader only
  resultAnnounce: "Résultat du pré-chiffrage affiché",
  back: "← Question précédente",
} as const;
