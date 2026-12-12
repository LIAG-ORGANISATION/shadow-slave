---
name: shadow-frontend
description: "Build or revise React components, responsive CSS, typography, accessibility and EN/FR states for Shadow Slave. Use for UI work such as archives, portraits, the atlas, dialogs or runic buttons."
---

# Frontend de l’encyclopédie

- Lire le composant de `src/pages/` ou `src/components/` et identifier le propriétaire du style. Les pages utilisent `docs/style.css`, la galerie `docs/tableaux.css` et les deux chargent ensuite `docs/runes.css`.
- Respecter les illustrations, les accents dorés, le lettrage Cinzel, les titres Cormorant et la lecture Spectral. Pour un bouton runique, garder le support transparent. Les deux pseudo-éléments portent la bordure et le fond découpés avec `--gem`. Tester le halo sur fond clair et sombre.
- Décrire les états en React. Utiliser les messages de `src/content/messages.ts`, les liens relatifs de `src/routes.ts` et le sélecteur commun. Conserver un premier rendu identique en HTML et à l’hydratation. Préserver les véritables liens et les contrôles clavier.
- Vérifier les libellés français les plus longs à 320 et 390 px, puis une largeur bureau. Contrôler le survol, le focus visible, le toucher, le contraste, la sortie par Échap et le retour du focus selon le composant.
- Lancer `npm run capture` pour les vues de référence, puis exercer les états spécifiques modifiés. Les captures ne couvrent pas seules la navigation. Ajouter le parcours utile à Playwright et lancer `npm run check`.
