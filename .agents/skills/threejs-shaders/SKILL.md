---
name: threejs-shaders
description: "Work on custom WebGL GLSL materials or shader defects in source scenes, including uniforms, foliage, water, depth, normals and color management. Use when built-in material settings cannot explain the issue."
---

# Shaders des scènes

Utiliser le [guide GLSL de CloudAI-X](references/guide.md) pour les attributs, les espaces de coordonnées, les matériaux et le diagnostic des shaders. Vérifier les exemples r186 contre la version réelle des exports, actuellement r187.

1. Identifier la source éditable, le matériau, le passage de rendu et le type de renderer. Les fichiers autonomes publiés sont des sorties compilées. Conserver le contexte WebGL 2 existant.
2. Isoler un défaut avec un affichage simple des normales, UV, valeurs de profondeur ou masques. Décrire les espaces de coordonnées, les unités et les entrées colorimétriques. Traiter les données de relief et de rugosité comme des valeurs linéaires.
3. Modifier un seul calcul, vérifier les diagnostics de compilation puis recompter les lectures de textures et les passes. Vérifier que les variations d’uniformes ne déclenchent pas une recompilation à chaque image.
4. Revoir la caméra fixe, le mouvement lent et la transition jour/nuit. Pour la végétation, inspecter les bords alpha lors du recul de la caméra. Conserver le repli en image fixe et les contrôles de la visionneuse.
