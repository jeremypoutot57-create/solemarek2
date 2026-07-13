# SEO.md — Solémarek v2

## Mandat
Profil C : le SEO local est un **vrai levier de trafic** (pas seulement de crédibilité). Une home forte + cohérence Google Business Profile. Pas de content mill, pas de pages doorway par commune — la couverture quartiers vit dans la section Zone et dans `areaServed`.

## Métadonnées (hand-written, vérifiées ≤60 / ≤155)

| Route | Title | Description |
|---|---|---|
| `/` | Plombier à Arras — Dépannage 89 € TTC \| Solémarek (49c) | Fuite, WC, chauffe-eau : dépannage à Arras et 5 km. 89 € TTC annoncés avant, payés après, garantie 6 mois. Entretien chaudière 129 €. Avis Google 5/5. (150c) |
| `/installation-chauffage` | Chauffagiste à Arras — Remplacement & devis \| Solémarek (55c) | Remplacement de chaudière, chauffe-eau, salle de bains à Arras. Devis ligne à ligne : matériel référencé, pose chiffrée, zéro surprise en fin de chantier. (154c) |
| `/merci` | noindex (robots meta + robots.txt disallow) | — |
| légales ×3 | titres simples, priorité sitemap 0.1 | — |

La description de `/` est le **nœud A1 du parcours de conversion** : prix + zone en premiers mots.

## Clusters sémantiques

| Cluster | Requêtes | Atterrissage |
|---|---|---|
| Primaire | plombier arras · dépannage plomberie arras · plombier urgence arras | `/` |
| Entretien | entretien chaudière arras · attestation entretien | `/#entretien` (route dédiée = candidate v2 selon la donnée `booking_click` entretien) |
| Chauffage | chauffagiste arras · remplacement chaudière arras | `/installation-chauffage` |
| Longue traîne symptôme | fuite chauffe-eau · wc bouché (+ arras) | FAQ + vocabulaire du pré-chiffrage |
| Communes | plombier achicourt / beaurains / dainville / saint-laurent-blangy / sainte-catherine | Section Zone de `/` + `areaServed` |

## JSON-LD livré

- **`Plumber`** (type spécifique, enfant de LocalBusiness) : NAP complet, `openingHoursSpecification` Mo–Sa 08:00–19:00, `priceRange` €€, `areaServed` (6 communes), `sameAs` Facebook, **`aggregateRating` 5/5 · 18** (source : fiche Google, vérifiée le 13/07/2026).
- **`Service` ×2** avec `offers.price` 89 / 129 EUR.
- **`FAQPage`** : uniquement les items sans [LOCK] (6 à ce jour, 8 une fois les LOCKs levés).
- **`BreadcrumbList`** sur `/installation-chauffage`.
- À affiner post-déploiement : coordonnées `geo` précises du 70 rue d'Amiens (reprendre celles de la fiche Google).

## Checklist NAP — à vérifier après mise en ligne, caractère par caractère

| Champ | Valeur canonique | Footer | JSON-LD | Fiche Google |
|---|---|---|---|---|
| Nom | Solémarek. | ✓ | ✓ | ☐ vérifier (la fiche affiche bien « Solémarek. ») |
| Adresse | 70 rue d'Amiens, 62000 Arras | ✓ | ✓ | ☐ |
| Téléphone | 07 43 60 72 40 | ✓ | ✓ (+33743607240) | ☐ |
| Horaires | Lun–Sam 8:00–19:00 | ✓ | ✓ | ☐ **aligner la fiche si différent** |
| Site | https://www.solemarek.com | — | ✓ | ☐ |
| Catégorie fiche | Plombier | — | Plumber | ☐ ajouter « Chauffagiste » en secondaire |

## OG images
`next/og`, par route, purement typographiques (H1 + Étiquette sur fond paper-50). Aucune image stock, nulle part.
