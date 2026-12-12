---
name: threejs-procedural-vegetation
description: "Design procedural trees, believable branches, canopy volume, foliage detail and wind in Three.js. Use especially for Ashen Barrow, bark, leaf clusters, roots and distant levels of detail."
---

# Végétation procédurale

Adaptation de Scott Sun. Consulter le [guide des formes botaniques, niveaux de détail et vent](references/botanical-archetypes-lod-and-wind.md).

1. Depuis les plans Rivage, Racines et Canopée, noter l’axe du tronc, les attaches, la charge des branches, les vides et les zones de contact au sol. Reproduire les proportions du concept art.
2. Dans les sources 3D, fixer une graine. Définir la croissance du tronc vers les ramifications. Contrôler la continuité du rayon, la décroissance et le raccord de l’écorce aux embranchements.
3. Grouper les feuilles sur les rameaux avec une orientation liée à la lumière. Réserver les plis et nervures aux premiers plans. Conserver la surface apparente du feuillage dans les niveaux lointains.
4. Appliquer le mouvement par hiérarchie. Les grosses branches bougent lentement et entraînent les extrémités. Utiliser `$3d-falling-leaves` pour les feuilles détachées.
5. Examiner les ombres, les contours, les sauts de niveau de détail et le scintillement en approche et en recul. Noter le coût et les écarts restants sur le même trajet.
