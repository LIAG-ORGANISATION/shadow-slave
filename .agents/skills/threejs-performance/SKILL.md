---
name: threejs-performance
description: "Measure WebGL 2 and Three.js performance in the five exported scenes. Use for slow camera switches, GPU memory, frame-time spikes, draw calls, rendering resolution and quality tradeoffs."
---

# Performance des visites

Lire les sections utiles du [guide technique CloudAI-X](references/guide.md) sur la mesure, le nombre de dessins, la mémoire et le coût par pixel. Les exemples ciblent r186. Les cinq exports actuels utilisent WebGL 2 et Three.js r187. Vérifier les API dans la version de la scène. Les sections WebGPU sont facultatives.

- Séparer la page React, le chargement de l’iframe et le rendu interne. Relever les requêtes avant ouverture et après fermeture. Vérifier la disparition de l’iframe, y compris après plusieurs visites.
- Comparer la même route, le même plan, la même lumière et les mêmes dimensions. Distinguer temps de première image et coût d’un mouvement à chaud. Sur matériel représentatif, relever durée médiane et p95 des images sur une trajectoire répétable. Noter le DPR et le mode qualité.
- Dans les sources de création, si disponibles, mesurer `renderer.info` sur une image complète. Tester une variable à la fois, par exemple la résolution interne, les ombres ou les appels de dessin. Comparer les contours du feuillage et la lecture de l’horizon après chaque modification.
- Les exports autonomes sous `docs/media/` contiennent déjà leur moteur. Conserver cette isolation. Si les sources manquent, limiter les changements à l’intégration vérifiable et identifier précisément le nouvel export nécessaire.
