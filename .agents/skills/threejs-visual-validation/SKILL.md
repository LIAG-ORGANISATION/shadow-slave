---
name: threejs-visual-validation
description: "Review an interactive render against a baseline with locked cameras and repeatable browser captures. Use for visual QA, rendering regressions, material and exposure comparisons and mobile fallback checks."
---

# Comparer les rendus

Adaptation du [protocole de Scott Sun](references/graphics-validation-protocol.md). Utiliser les contrôles disponibles dans les exports du projet.

1. Lancer `npm run capture -- --label before` sur la version de départ puis `npm run capture -- --label after` après la modification. Les captures sont locales dans `.captures/`. Comparer les deux manifestes et identifier les vues stables. Pour une autre caméra, ajouter une vue nommée dans le script.
2. Vérifier largeur, DPR, lumière, instant, mouvement réduit, graine si disponible et chemin de rendu. Comparer des régions fixes à taille réelle. Un repli JPG et un rendu WebGL sont deux cas distincts.
3. Examiner successivement les silhouettes et contacts, l’exposition et les ombres, les matériaux et l’horizon. Dans les sources disponibles, isoler la couche soupçonnée puis tester sa contribution sans modifier plusieurs paramètres à la fois.
4. Rejouer aussi les transitions en mouvement normal. Pour un défaut mobile, vérifier sur le matériel concerné. Les captures Chromium ne démontrent ni fluidité GPU ni stabilité temporelle.
5. Livrer la vue, l’écart observable, la correction, la preuve et les limites. Signaler les contrôles inaccessibles. Les scripts de mesure externes de l’original ne sont pas installés.
