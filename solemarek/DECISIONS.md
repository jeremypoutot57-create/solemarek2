# DECISIONS.md — Solémarek v2 · Pass 4

## Écarts au brief, tous listés

1. **StickyMobileBar toujours visible sur mobile** au lieu d'« après le hero » (DESIGN-SYSTEM §4.2). Raison : zéro JS dépensé sur du mobilier (budget 40 KB), le seul coût est une redondance des CTA sur un unique viewport. CSS `:has(:focus)` la masque pendant la saisie.
2. **Ajout d'une section formulaire sur `/` (`#demande`)** — absente du blueprint Pass 1. Nécessaire : le résultat `QUOTE_EXPRESS` du pré-chiffrage doit router vers un formulaire de panne, et celui de la page chauffage est calibré projet, pas panne. Amendement de blueprint, pas de copy nouvelle (le contenu vient de `formDepannage`, Pass 3).
3. **FAQ : les items contenant un [LOCK] sont filtrés au rendu** (home : 6/8 visibles ; chauffage : 1/4). Le schema FAQPage ne reçoit que les items visibles. Ils réapparaissent automatiquement une fois la donnée fournie — `check:locks` les garde bruyants d'ici là.
4. **`aggregateRating` livré** (5/5 · 18) : la source est résolue et vérifiable (fiche Google consultée le 13/07/2026). Le **lien visible** vers la fiche reste conditionné au LOCK de l'URL — le bloc avis s'affiche sans le lien tant qu'elle manque.
5. **Section vidéo conditionnée au LOCK de l'URL du player** — masquée d'ici là, jamais de placeholder.
6. **OG images en police système** (pas Bricolage) : charger une fonte custom dans `next/og` ajoute de la complexité pour un gain marginal — purement typographiques, conformes au fond.
7. **Avis « myriam r. » écarté** malgré sa qualité : son premier mot est sur la liste C3. Les guillemets clients ne sont jamais réécrits — donc exclusion plutôt qu'édition.
8. **Ponctuation terminale normalisée sur les citations tronquées** (« ! » → « . » en fin de coupe) ; les mots ne sont jamais touchés. Items `truncated: true` à compléter verbatim depuis la fiche (bloqueur ship).
9. **Compteurs statistiques v1 (300+, 92 %, <90 min, 50 000 L, 17 ans) : absents du build.** Règle C2.1 — aucune base fournie. Le mécanisme + les avis font désormais ce travail de persuasion.
10. **`/entretien-chaudiere` non construite** (argumentée au Gate 1) : ancre `/#entretien` + Service JSON-LD dédié ; décision v2 pilotée par `booking_click` entretien.
11. **CGV livrées en squelette structuré** reflétant le mécanisme publié (forfait, devis, garantie, rétractation L221-18/28, médiation) — relecture juridique = LOCK bloquant avant mise en ligne.
12. **`geo` omis du JSON-LD** plutôt qu'approximé : les coordonnées précises du 70 rue d'Amiens se reprennent de la fiche Google (SEO.md).

## Auto-critique — les six tests

1. **Test persona** (l'Arrageois, 21 h 40, téléphone en main) : sur 390 px, le H1 nomme la panne et la peur, l'Étiquette affiche 89 € TTC, les deux entrées (appel / créneau) tiennent dans le premier écran, la sticky bar les maintient ensuite. Le miroir décrit sans vendre. **Passe.**
2. **Test du sceptique** (90 s, le voisin du groupe Facebook / le bailleur) : chaque chiffre visible a une source (89/129 = l'offre ; 5/5·18 = la fiche ; 9 h→11 h = un avis daté). Adresse réelle, horaires réels, un bloc qui dit ce qu'on ne fait pas. Rien qui fasse grimacer. **Passe.**
3. **Passe substance** : suppressions rapportées — compteurs (déc. 9), section vidéo tant que l'URL manque (déc. 5), FAQ verrouillées (déc. 3), fourchettes chauffage non inventées (slot vide + LOCK). Chaque section restante a son job en commentaire dans le code. **Passe.**
4. **Grep C3** : zéro occurrence sur `content/` (mots bannis + exclamations), vérifié au script en fin de Pass 3 et re-vérifiable à tout moment. **Passe.**
5. **Audit périmètre honnête** : zone 89 € bornée trois fois (hero implicite, carte offre, bloc « Ce que le forfait ne couvre pas »), bascule devis expliquée dans l'objection n°1 ET la FAQ, dimanche assumé dans l'objection n°4 avec l'avis d'Al B. en preuve deux sections plus haut. La surprise sur place — la machine à avis 1 étoile — n'a plus d'angle mort. **Passe.**
6. **Les trois améliorations restantes (sans diplomatie)** :
   - **La chaîne de preuve est incomplète tant que les avis tronqués ne sont pas complétés verbatim et l'URL de la fiche posée.** Un sceptique qui ne peut pas cliquer vers la source est un sceptique qui repart. C'est 15 minutes de travail opérateur et c'est le premier bloqueur.
   - **La page chauffage est la plus faible du site** : sans photos de chantiers ni fourchettes, elle argumente bien mais ne montre rien — or l'acheteur projet compare des devis ET des réalisations. Trois photos avant/après réelles changeraient sa conversion plus que n'importe quelle réécriture.
   - **Le poste horaires est une opportunité ratée à moitié** : « lun–sam 8–19 » est désormais affiché, mais la promesse implicite du hero (« ce soir ») mérite d'être confrontée à la réalité du planning après 4 semaines de données `tel_tap` par heure. Si les appels de 19 h–22 h sont nombreux et perdus, la vraie décision business n'est pas sur le site — c'est une astreinte.
