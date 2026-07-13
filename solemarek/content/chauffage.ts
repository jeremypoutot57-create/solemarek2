// content/chauffage.ts — /installation-chauffage. Buyer 3: the considered project,
// 2–3 devis open in other tabs. The page's job: win on transparency and speed-to-devis.

export const hero = {
  overline: "Installation · Remplacement · Salle de bains",
  h1: "Votre chaudière fatigue. Le devis, lui, peut être clair.",
  subhead:
    "Remplacement de chaudière ou de chauffe-eau, création de salle de bains à Arras : un chiffrage détaillé ligne à ligne, sans découverte en fin de chantier.",
  ctaPrimary: "Demander mon devis →",
  reassurance: "Réponse rapide. Le devis est gratuit et n'engage que nous.", // caption
} as const;

export const pricing = {
  overline: "Le prix",
  h2: "Comment le prix se construit.",
  body:
    "Vous comparez des devis — c'est exactement ce qu'il faut faire. Le nôtre se lit sans dictionnaire :",
  items: [
    { label: "Le matériel", body: "Marque, modèle et référence, chiffrés ligne à ligne. Vous pouvez vérifier chaque prix." },
    { label: "La pose", body: "Le temps annoncé, le tarif horaire écrit. Pas de « forfait chantier » opaque." },
    { label: "Rien d'autre", body: "Ce qui n'est pas sur le devis n'apparaîtra pas sur la facture." },
  ],
  lockNote: "[LOCK — fourchettes de prix indicatives par type de chantier (remplacement chaudière, chauffe-eau, SDB) : à fournir. Le profil C convertit mieux avec des fourchettes affichées. Section prête à les recevoir.]",
} as const;

export const aides = {
  overline: "Aides et primes",
  h2: "On vous dit la vérité sur les aides.",
  body:
    "Nous ne sommes pas certifiés RGE à ce jour. Avec nous, ne comptez donc aucune aide publique — MaPrimeRénov', CEE — dans votre budget. Méfiez-vous de qui vous promet des primes sans numéro de certificat vérifiable : c'est souvent le premier signal d'un devis gonflé. Si la certification est obtenue un jour, elle sera affichée ici noir sur blanc, avec son numéro.",
} as const;

export const process = {
  overline: "Le chemin vers le devis",
  h2: "Trois étapes, zéro engagement.",
  steps: [
    { h3: "Vous décrivez le projet", body: "Deux lignes et des photos suffisent pour démarrer. L'existant, l'envie, la contrainte." },
    { h3: "On échange", body: "Un appel pour cadrer — et une visite quand le chantier le demande. Vous repartez avec les bonnes questions, pas avec une pression commerciale." },
    { h3: "Vous recevez le devis", body: "Détaillé ligne à ligne : matériel référencé, pose chiffrée. Il se compare — c'est fait pour." },
  ],
} as const;

export const proof = {
  overline: "Chantiers",
  h2: "Ils nous ont confié le leur.",
  items: [
    {
      quote: "Travail propre, sérieux et professionnelle pour rénovation d'une salle de bain. Je recommande.",
      attribution: "Bruno K. · Avis Google · salle de bains, avril 2026",
      truncated: false,
    },
    {
      quote: "Très bon travail et équipe sympathique.",
      attribution: "Zen Esthétique Arras (commerce) · Avis Google · mars 2026",
      truncated: false,
    },
  ],
  gbpCta: "Voir les 18 avis sur Google →",
  photosLock: "[LOCK — photos avant/après de chantiers réels : à fournir. Sans elles, cette section n'affiche que les avis — pas de banque d'images, jamais.]",
} as const;

export const faq = {
  overline: "FAQ",
  h2: "Les questions du projet.",
  items: [
    {
      q: "En combien de temps j'ai mon devis ?",
      a: "Rapidement après l'échange — et si une visite est nécessaire, on vous le dit dès l'appel. [LOCK — délai d'engagement précis (48 h ? 5 jours ?) à confirmer pour l'afficher.]",
    },
    {
      q: "Vous travaillez avec quelles marques ?",
      a: "[LOCK — marques réellement posées (chaudières, chauffe-eaux, sanitaire) à lister. Do NOT invent.]",
    },
    {
      q: "Le dépannage à 89 €, c'est aussi pour le chauffage ?",
      a: "Le forfait couvre le dépannage plomberie. Une panne de chaudière ou un remplacement passe par un diagnostic puis un chiffrage — le prix dépend de la pièce, on ne va pas prétendre le contraire.",
    },
    {
      q: "L'entretien annuel est-il inclus après l'installation ?",
      a: "[LOCK — politique réelle (1er entretien offert ? rappel automatique ?) à confirmer. Do NOT invent.]",
    },
  ],
} as const;

export const finalCta = {
  h2: "Un projet se compare. Commencez par un devis qui se lit.",
  body: "Deux lignes, une photo, et le chiffrage arrive.",
  ctaPrimary: "Demander mon devis →",
  ctaPhone: "Appeler le 07 43 60 72 40",
} as const;
