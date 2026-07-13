// content/home.ts — every user-facing string of the home route.
// Hierarchy is encoded in key names. Client quotes are verbatim Google reviews,
// trimmed only at sentence boundaries — never rewritten (see COPY-RATIONALE §4).

export const hero = {
  overline: "Plombier-chauffagiste · Arras et 5 km autour",
  h1: "Une fuite ce soir. Un prix connu avant qu'on vienne.",
  subhead:
    "Chaque heure d'attente aggrave le dégât. Dépannage à Arras : 89 € TTC annoncés avant, payés après l'intervention, garantis 6 mois.",
  etiquette: "89 € TTC — prix annoncé = prix payé", // the signature chip
  ctaPrimary: "Réserver un dépannage →",
  ctaPhone: "Appeler le 07 43 60 72 40",
  reassurance: "Créneau confirmé par SMS. Paiement après l'intervention.", // caption
} as const;

export const trustStrip = {
  items: [
    "Prix annoncé = prix payé",
    "Devis avant tout complément",
    "Paiement après l'intervention",
    "Garantie 6 mois",
    "5/5 sur Google (18 avis)",
  ], // caption level
} as const;

export const mirror = {
  // The highest-stakes copy on the site. Lead-size declaratives, no heading above them.
  lines: [
    "Il est 21 h 40. L'eau goutte sous le ballon, la serviette est déjà trempée.",
    "Vous tapez « plombier Arras ». Trois numéros surtaxés, deux plateformes, zéro adresse.",
    "Vous avez lu les histoires : le dépannage annoncé à 90 € qui finit à 800.",
    "Vous ne cherchez pas un « artisan de confiance ». Vous cherchez un prix, un créneau, une tête.",
    "Et pendant ce temps, l'eau continue.",
  ],
} as const;

export const reframe = {
  overline: "Le mécanisme",
  h2: "Le vrai risque, ce n'est pas la fuite.",
  body:
    "C'est la facture que personne ne veut vous annoncer. Une fuite se répare en une heure ; une facture découverte après coup se paie pendant des semaines. Alors on a inversé l'ordre : le prix vient en premier, le paiement en dernier.",
  chain: [
    { label: "Prix affiché", body: "89 € TTC, connu avant qu'on parte." },
    { label: "Devis avant tout complément", body: "Au-delà de 30 minutes ou d'une grosse pièce : on s'arrête, on chiffre, vous décidez." },
    { label: "Paiement après", body: "Vous payez une fois le travail fait. Pas avant." },
    { label: "Garantie 6 mois", body: "Sur l'intervention, écrite sur la facture." },
    { label: "Rapport PDF", body: "Ce qu'on a trouvé, ce qu'on a fait — envoyé après chaque passage." },
  ],
} as const;

export const offers = {
  overline: "Tarifs",
  h2: "Deux offres, deux prix, rien de caché.",
  cards: [
    {
      h3: "Dépannage plomberie",
      etiquette: "89 € TTC — prix annoncé = prix payé",
      includes: [
        "Déplacement — Arras et 5 km",
        "Diagnostic sur place",
        "Jusqu'à 30 minutes de main-d'œuvre",
        "Petites pièces et consommables",
      ],
      cta: "Réserver un dépannage →",
      caption: "Au-delà du forfait : devis clair avant de continuer, jamais après.",
    },
    {
      h3: "Entretien annuel chaudière",
      etiquette: "129 € TTC — attestation incluse",
      includes: [
        "Contrôle complet et nettoyage",
        "Attestation d'entretien pour votre assurance",
        "Réglages et conseils d'usage",
        "Rappel automatique l'année suivante",
      ],
      cta: "Planifier mon entretien →",
      caption: "Hors urgence — choisissez la semaine qui vous arrange.",
    },
  ],
} as const;

export const process = {
  overline: "Comment ça se passe",
  h2: "Quatre étapes, quatre preuves.",
  steps: [
    {
      h3: "Vous décrivez le souci",
      body: "Au téléphone ou en trois questions ci-dessous. Vous repartez avec un prix — pas avec un « on verra sur place ».",
    },
    {
      h3: "Vous choisissez le créneau",
      body: "En ligne ou de vive voix. Confirmation par SMS dans la minute.",
    },
    {
      h3: "On intervient",
      body: "Technicien identifié, heure d'arrivée annoncée. Si le chantier dépasse le forfait : on s'arrête, on chiffre, vous décidez.",
    },
    {
      h3: "Vous payez — après",
      body: "Facture détaillée, rapport PDF de ce qui a été fait, garantie 6 mois écrite.",
    },
  ],
} as const;

export const zone = {
  overline: "Zone",
  h2: "Arras et 5 km autour.",
  body:
    "Le forfait dépannage couvre Arras — Centre, Grand'Place, Baudimont, Ronville, Saint-Michel, Méaulens — et les communes limitrophes. Plus loin, on intervient sur devis : le déplacement est chiffré avant, jamais découvert après.",
  chips: [
    "Arras Centre", "Baudimont", "Ronville", "Saint-Michel", "Méaulens",
    "Achicourt", "Beaurains", "Dainville", "Sainte-Catherine", "Saint-Laurent-Blangy",
  ],
} as const;

export const reviews = {
  overline: "Avis Google — 5/5, 18 avis",
  h2: "Ce que disent les voisins.",
  // Verbatim Google reviews. [VERBATIM-CHECK]: items marked truncated:true were cut by
  // Google's "Plus" — complete them word-for-word from the fiche before ship.
  items: [
    {
      quote: "J'ai appelé à 09h00, j'ai eu la secrétaire au téléphone, super agréable au passage, intervention 2h00 plus tard. Le problème a été résolu.",
      attribution: "Matthieu D. · Avis Google · dépannage, décembre 2025",
      truncated: true,
    },
    {
      quote: "Petite fourniture nécessaire avec main d'oeuvre. Nouveau devis accepté. Tarifs compétitifs et technicien Matthieu au top.",
      attribution: "Olivier K. · Avis Google · avril 2026",
      truncated: false,
    },
    {
      quote: "Appel un dimanche, pas d'employés disponibles mais le lundi matin intervention rapide et efficace, tout comme mon interlocutrice qui a fait le maximum pour nous aider.",
      attribution: "Al B. · Avis Google · février 2026",
      truncated: true,
    },
    {
      quote: "Traitement rapide, secrétaire et technicien sympathique et les prix sont plus que abordable par rapport à beaucoup d'autre plombier qui pourrait essayer de surfacturer.",
      attribution: "Mathieu C. · Avis Google · juin 2026",
      truncated: true,
    },
    {
      quote: "Très satisfaite de l'intervention pour l'entretien annuel de ma chaudière. Rdv rapide. Intervenant très agréable et professionnel. Tarif très satisfaisant.",
      attribution: "Marie-José C. · Avis Google · entretien, novembre 2025",
      truncated: true,
    },
    {
      quote: "Intervention rapide (moins de 48 heures pour un problème non urgent). A fait du bon travail en modifiant l'installation mal pensée à la base.",
      attribution: "Arthur L. · Avis Google · janvier 2026",
      truncated: true,
    },
  ],
  gbpCta: "Voir les 18 avis sur Google →",
} as const;

export const objections = {
  overline: "Les questions qu'on nous pose vraiment",
  h2: "Vous hésitez ? C'est normal. Voilà les réponses.",
  // First two items rendered open by default.
  items: [
    {
      q: "C'est quoi, le piège du 89 € ?",
      a: "Il n'y en a pas, et c'est vérifiable : le forfait couvre le déplacement, le diagnostic, 30 minutes de main-d'œuvre et les petites pièces. Si le chantier dépasse — plus de temps, une pièce importante — on s'arrête et on vous remet un chiffrage. Vous acceptez, ou vous en restez au forfait. La décision reste chez vous.",
    },
    {
      q: "Et si ça dépasse les 30 minutes ?",
      a: "On s'arrête, on vous explique ce qu'il reste à faire et ce que ça coûte, par écrit. Rien ne se poursuit sans votre accord. C'est le fonctionnement décrit dans nos CGV.",
    },
    {
      q: "Vous venez vraiment aujourd'hui ?",
      a: "Souvent, oui — un client nous a appelés à 9 h, l'intervention était faite à 11 h. Mais on ne promet pas l'impossible : si la journée est pleine, on vous le dit au téléphone et on vous donne le premier vrai créneau.",
    },
    {
      q: "Et le soir, le week-end ?",
      a: "On est ouverts du lundi au samedi, de 8 h à 19 h. Le dimanche, personne ne décroche — et on préfère vous le dire que de vendre du 24/7. Un client nous a laissé un message un dimanche : l'intervention était faite le lundi matin. Hors horaires, laissez un message, on rappelle en priorité à l'ouverture.",
    },
    {
      q: "Je suis locataire — qui paie ?",
      a: "En règle générale, l'entretien courant et les petits débouchages sont à la charge du locataire ; les remplacements et la vétusté, à celle du propriétaire. On vous le dit clairement sur place, et le rapport PDF sert de justificatif auprès de votre propriétaire ou de votre agence.",
    },
  ],
} as const;

export const scope = {
  overline: "Pour être clair",
  h2: "Ce que le forfait ne couvre pas.",
  items: [
    "Au-delà de 5 km d'Arras : on vient, mais sur devis — le déplacement est chiffré avant le départ.",
    "Les remplacements (chauffe-eau, chaudière, robinetterie complète) ne tiennent pas dans un forfait de 30 minutes : ils passent par un devis, express mais réel.",
    "Une pièce importante n'est jamais « incluse en douce » puis facturée : elle apparaît sur un chiffrage que vous validez d'abord.",
  ],
  closing: "Un forfait qui couvrirait tout serait un mensonge. Celui-ci couvre exactement ce qui est écrit.", // body
} as const;

export const faq = {
  overline: "FAQ",
  h2: "Avant d'appeler, vous vous demandez peut-être…",
  items: [
    {
      q: "Le 89 €, c'est vraiment tout compris ?",
      a: "Oui, pour ce qui est écrit : déplacement dans la zone Arras + 5 km, diagnostic, 30 minutes de main-d'œuvre, petites pièces et consommables. Ce qui sort de ce cadre fait l'objet d'un devis avant de continuer — jamais d'une surprise sur la facture.",
    },
    {
      q: "En combien de temps quelqu'un arrive ?",
      a: "Ça dépend du jour, et on ne vend pas du 24/7. En pratique, des clients appelés le matin ont été dépannés dans la journée, et le non-urgent passe généralement sous 48 heures. Le plus fiable : appelez, on vous donne un vrai créneau.",
    },
    {
      q: "L'attestation d'entretien est-elle valable pour mon assurance ?",
      a: "Oui. Chaque entretien à 129 € se termine par la remise d'une attestation d'entretien — le document que votre assureur demande en cas de sinistre.",
    },
    {
      q: "Que couvre la garantie 6 mois ?",
      a: "L'intervention réalisée, écrite noir sur blanc sur la facture. [LOCK — périmètre exact main-d'œuvre / pièces à confirmer avant publication. Do NOT invent.]",
    },
    {
      q: "Vous intervenez chez les professionnels ?",
      a: "Oui — commerces, cabinets, petites structures d'Arras, aux mêmes conditions et aux mêmes prix que les particuliers.",
    },
    {
      q: "Comment se passe le paiement ?",
      a: "Après l'intervention, une fois le travail fait et vérifié avec vous. [LOCK — moyens de paiement acceptés (CB, virement, espèces ?) à confirmer. Do NOT invent.]",
    },
    {
      q: "Vous faites aussi l'installation et le remplacement ?",
      a: "Oui : remplacement de chaudière, chauffe-eau, création et rénovation de salle de bains. Ces chantiers passent par un devis détaillé — le fonctionnement est décrit sur la page installation et chauffage.",
    },
    {
      q: "Vous intervenez en dehors d'Arras ?",
      a: "Oui, sur devis. Le forfait 89 € s'arrête à 5 km d'Arras ; au-delà, le déplacement est chiffré avant le départ, pas découvert à l'arrivée.",
    },
  ],
} as const;

export const finalCta = {
  h2: "L'eau ne s'arrêtera pas toute seule.",
  body: "Un créneau se réserve en une minute. Un appel va encore plus vite.",
  ctaPrimary: "Réserver un dépannage →",
  ctaPhone: "Appeler le 07 43 60 72 40",
} as const;
