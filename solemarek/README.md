# Solémarek — site v2

Next.js 15 (App Router) · TypeScript strict · Tailwind (consomme `tokens.json`) · statique + 2 Server Actions · Vercel.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # ÉCHOUE tant qu'il reste des [LOCK] — c'est voulu
SKIP_LOCKS=1 npm run build   # preview uniquement, ne JAMAIS déployer ainsi
```

## Variables d'environnement

| Variable | Rôle |
|---|---|
| `RESEND_API_KEY` | Envoi des formulaires vers contact@solemarek.fr. Sans clé : la demande est loggée en console, pas envoyée. Le domaine d'expédition (`formulaire@solemarek.fr`) doit être vérifié dans Resend. |

## Modifier la copy et les prix — sans toucher au JSX

Tout le texte vit dans `content/` :

- **Prix** : `content/home.ts` → `offers.cards[].etiquette` + `content/shared.ts` → `meta.home.description` (le prix y figure aussi) + `app/cgv/page.tsx` (articles 2–3).
- **Hero, miroir, objections, FAQ, périmètre** : `content/home.ts`.
- **Page chauffage** : `content/chauffage.ts`.
- **Pré-chiffrage** (questions, résultats) : `content/prechiffrage.ts` ; la logique de classement : `lib/classify.ts`.
- **Coordonnées, horaires, liens Cal.com, fiche Google** : `content/site.ts`.
- **Formulaires et erreurs** : `content/shared.ts`.

Règle absolue héritée du brief : **grep C3 avant tout ajout de texte** — pas de mots bannis, pas de point d'exclamation, pas de chiffre sans base.

## Le système [LOCK]

`npm run check:locks` liste tout ce qui manque encore. Le build échoue tant que la liste n'est pas vide. Restent à fournir :

1. Directeur de la publication, hébergeur (mentions légales)
2. Assureur décennale + RC pro (mentions légales — **obligation légale artisan**)
3. Médiateur de la consommation (mentions légales + CGV art. 8 — **obligation B2C**)
4. Moyens de paiement (CGV art. 5, FAQ) et périmètre garantie pièces/MO (CGV art. 6, FAQ)
5. URL publique de la fiche Google (lien « Voir les 18 avis »)
6. URL du player vidéo v1 (`content/site.ts` → `video.url`) — la section vidéo reste masquée sans elle
7. Complétion **verbatim** des avis marqués `truncated: true` dans `content/home.ts` (le « Plus » de Google les a coupés)
8. Fourchettes chauffage (`content/chauffage.ts` → `pricing.lockNote`), marques posées, politique 1er entretien
9. Durée de conservation RGPD (`content/site.ts` → `legal.rgpdRetention`)
10. Relecture juridique des CGV avant mise en ligne

## Assets à déposer dans `public/`

- `logo-canard.svg` — reprendre l'asset du site v1 (header, 32×32)
- `video-poster.jpg` — image de couverture de la vidéo (si vidéo activée)

## Mesure (sans cookie, sans bandeau)

`components/Analytics.tsx` écoute les attributs `data-track` / `data-track-view` et pousse vers `window.plausible` s'il existe. Pour activer : ajouter le script Plausible (ou équivalent cookieless) dans `app/layout.tsx`. Événements émis : `hero_cta_click`, `tel_tap` (header/hero/sticky/final), `booking_click` (par emplacement), `tool_start`, `tool_q{n}_complete`, `tool_result` (par classification), `video_play`, `reviews_view`, `objection_view`, `scope_view`, `form_start`, `form_field_abandon` (par champ), `form_submit`, `conversion_complete` (sur `/merci`).

**Les deux chiffres qui comptent** : taux `tel_tap + booking_click` depuis le hero, et taux `tool_result → booking_click`. Le reste est de la vanité — ne construisez pas de dashboard au-delà de ces deux courbes.

## Déploiement (Vercel)

1. `vercel` depuis ce dossier (ou import GitHub)
2. Renseigner `RESEND_API_KEY`
3. Domaine : www.solemarek.com — conserver le numéro et les URLs Cal.com existantes
4. Après mise en ligne : vérifier la cohérence NAP avec la fiche Google (voir SEO.md)
