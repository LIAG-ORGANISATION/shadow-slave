---
name: optimize-web-animations
description: "Profile animation lag in the portrait gallery, CSS effects and embedded scenes. Use for stutter, excessive motion, repeated switches, video playback, hidden-tab work or suspected leaks."
---

# Mesurer le mouvement

Adaptation du guide de Meng To pour React, les vidéos de la galerie et les visites WebGL.

1. Reproduire sur la page exacte en mode production avec `npm run build` puis `npm run preview`. Fixer la largeur, le DPR, le navigateur, le matériel et la préférence de mouvement. Séparer chargement à froid et lecture stabilisée.
2. En galerie, alterner cinq fois entre deux portraits, faire une pause, masquer puis réafficher l’onglet. Contrôler les téléchargements MP4 et les vidéos réellement en lecture. Après le fondu, un seul portrait doit rester actif. Avec mouvement réduit, attendre une action avant le premier chargement vidéo.
3. Distinguer une transition CSS, un décodage vidéo et une boucle WebGL. Inspecter le profil des images lentes, les recalculs de mise en page, les peintures, la mémoire observable et les ressources conservées. Pour le survol, inclure les pseudo-éléments et les filtres dans la mesure.
4. Corriger la cause observée. À la fermeture, suspendre les médias, libérer les écouteurs et annuler les travaux différés. Vérifier la reprise après une pause et les changements rapides pendant un chargement.
5. Rejouer le même parcours et comparer avec la référence. Vérifier la variante à mouvement réduit avec `npm run test:e2e -- --grep "volume comparison"` après compilation. Documenter séparément les mesures matérielles et les tests automatisés sous SwiftShader.
