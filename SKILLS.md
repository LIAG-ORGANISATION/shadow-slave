# Skills du projet

Les 19 skills sont versionnés dans [.agents/skills](.agents/skills). Après avoir cloné ou mis à jour le dépôt, ouvrir une nouvelle session Codex à sa racine. Aucune installation globale ni dépendance npm supplémentaire. Les outils qui ne découvrent pas ce dossier peuvent lire directement les fichiers ci-dessous.

Le [guide de développement](CONTRIBUTING.md) décrit les commandes et les validations. Pour demander un travail précis, nommer le skill avec `$`. Deux exemples utiles pour ce projet suivent.

> Avec $diagnosing-bugs puis $tdd, reproduis le halo rectangulaire du bouton Explore in 3D et vérifie aussi le focus clavier en français.

> Avec $threejs-reference-reading et $threejs-temporal-stability, compare l’horizon de la Cité sombre à la référence et repère ce qui scintille pendant le changement de plan.

## Développement et interface

| Skill | Origine | Quand l’utiliser |
| --- | --- | --- |
| [implement](.agents/skills/implement/SKILL.md) | Matt Pocock | Découper une demande en comportements vérifiables, de la donnée au navigateur. |
| [tdd](.agents/skills/tdd/SKILL.md) | Matt Pocock | Écrire un test qui échoue, le faire passer, puis simplifier. |
| [diagnosing-bugs](.agents/skills/diagnosing-bugs/SKILL.md) | Matt Pocock | Reproduire un défaut et départager les causes possibles. |
| [code-review](.agents/skills/code-review/SKILL.md) | Matt Pocock | Relire le diff en vérifiant le besoin, les régressions et les tests. |
| [shadow-frontend](.agents/skills/shadow-frontend/SKILL.md) | Projet | Concevoir les composants React, les runes, le focus et les états tactiles en EN et FR. |
| [optimize-web-animations](.agents/skills/optimize-web-animations/SKILL.md) | Meng To | Diagnostiquer les saccades de la galerie et le coût des animations CSS. |
| [design-motion-for-shot-transitions](.agents/skills/design-motion-for-shot-transitions/SKILL.md) | Meng To | Préparer une transition en conservant le point d’attention entre deux plans. |

## Direction artistique et scènes

| Skill | Origine | Quand l’utiliser |
| --- | --- | --- |
| [threejs-reference-reading](.agents/skills/threejs-reference-reading/SKILL.md) | Scott Sun | Traduire un concept art en critères de cadrage, valeurs et profondeur. |
| [3d-virtual-tour](.agents/skills/3d-virtual-tour/SKILL.md) | Meng To | Organiser les points de vue et déplacements d’une visite. |
| [light-photorealistic-threejs-sets](.agents/skills/light-photorealistic-threejs-sets/SKILL.md) | Meng To | Équilibrer lumière principale, rebonds et ombres de contact dans la salle du trône. |
| [3d-high-resolution-textures](.agents/skills/3d-high-resolution-textures/SKILL.md) | Meng To | Choisir les cartes PBR et la résolution de l’écorce selon la distance. |
| [3d-sky-background](.agents/skills/3d-sky-background/SKILL.md) | Meng To | Raccorder le ciel, la brume et la ligne d’horizon. |
| [3d-kasumidera-ultra-realism](.agents/skills/3d-kasumidera-ultra-realism/SKILL.md) | Meng To | Étudier le réalisme d’un décor extérieur, ses surfaces et son atmosphère. |
| [threejs-procedural-vegetation](.agents/skills/threejs-procedural-vegetation/SKILL.md) | Scott Sun | Construire les masses de feuillage, les branches et les variations d’échelle. |
| [3d-falling-leaves](.agents/skills/3d-falling-leaves/SKILL.md) | Meng To | Animer la chute des feuilles et limiter le coût des particules. |

## WebGL et validation

| Skill | Origine | Quand l’utiliser |
| --- | --- | --- |
| [threejs-shaders](.agents/skills/threejs-shaders/SKILL.md) | CloudAI-X | Examiner les matériaux, les espaces colorimétriques et les shaders GLSL. |
| [threejs-performance](.agents/skills/threejs-performance/SKILL.md) | CloudAI-X | Mesurer le temps par image, la mémoire et le coût du rendu. |
| [threejs-temporal-stability](.agents/skills/threejs-temporal-stability/SKILL.md) | Scott Sun | Isoler le scintillement des silhouettes ou textures pendant un travelling. |
| [threejs-visual-validation](.agents/skills/threejs-visual-validation/SKILL.md) | Scott Sun | Comparer des captures à caméra et taille identiques, puis rejouer le mouvement. |

## Sources et choix

- [Matt Pocock](https://github.com/mattpocock/skills) fournit le processus de développement. Les quatre adaptations utilisent les tests et les conventions de ce dépôt. La création de tickets, la délégation et la publication restent liées à la demande en cours.
- [UI Skills 3D](https://www.ui-skills.com/skills/3d) a servi à repérer les cinq guides `3d-*` de [Meng To](https://github.com/MengTo/Skills). Les portraits restent des illustrations et des vidéos. Le guide Kasumidera reprend les principes de rendu sans dépendre de services de génération.
- [Scott Sun](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) complète la direction artistique par une méthode de comparaison en image fixe et en mouvement. Les outils de capture tiers sont remplacés par [le script Playwright du projet](scripts/capture.ts).
- [CloudAI-X](https://github.com/CloudAI-X/threejs-skills) fournit les références techniques. Les exemples ciblent Three.js r186. Vérifier les API avec les exports WebGL 2 r187 du projet. Les sources de création des scènes sont conservées séparément.

## Maintenance

Le [registre](.agents/skills.lock.json) indique le commit source, les empreintes SHA-256 des fichiers repris à l’identique et le mode d’intégration de chaque guide. Les licences MIT sont conservées dans chaque dossier concerné.

| Mode | Signification |
| --- | --- |
| `upstream` | Guide original et références sélectionnées |
| `adapted` | Instructions adaptées au projet, avec éventuellement des documents originaux |
| `reference` | Instructions locales et guide complet sous `references/` |
| `local` | Rédaction propre au projet |

1. Choisir un commit précis, relire les changements, les liens et la licence. Vérifier la compatibilité avec notre pile. Les mentions d’autres skills dans les exemples amont sont facultatives.
2. Conserver un dossier par skill avec `SKILL.md`, son nom et sa description. Importer uniquement la documentation utile et les licences. Préserver les adaptations locales.
3. Reporter le lien vers le commit et les empreintes des fichiers copiés dans le registre. Calculer chaque empreinte avec `sha256sum chemin/du/fichier` après comparaison avec la source originale. Conserver les fins de ligne LF.
4. Mettre à jour le tableau concerné et lancer `npm run skills:check`. Ce contrôle hors ligne vérifie le catalogue, les liens locaux, les métadonnées et les empreintes du registre. Vérifier la découverte dans une nouvelle session Codex.
