# Guide de développement

## Premier lancement

Depuis la racine du dépôt, utiliser Node.js 24 et lancer les commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir <http://127.0.0.1:4173/shadow-slave/fr/>. Après une modification TypeScript, attendre le message de fin de compilation puis actualiser la page. Pour choisir un autre port sous Bash, utiliser `PORT=4200 npm run dev`.

## Développer une modification

Le [catalogue des skills](SKILLS.md) donne les guides facultatifs pour chaque étape. Le processus fonctionne aussi sans agent.

1. **Cadrer.** Décrire le résultat observable, le chemin pour y arriver et le cas qui doit rester inchangé. Relever le point de départ avec `git status -sb` et `git rev-parse HEAD`. Pour une demande large, commencer par un parcours complet et vérifiable.
2. **Reproduire.** Pour un bug, préciser URL, langue, dimensions et séquence d’actions. Pour une évolution visuelle, capturer la version initiale avant de toucher aux sources.
3. **Écrire un test qui échoue.** Utiliser Node pour les données et le HTML généré, Playwright pour les interactions. Vérifier la cause de l’échec. Par exemple, pour le halo du bouton 3D, vérifier le fond transparent au survol et inspecter la découpe des coins sur la capture.
4. **Faire passer le test.** Modifier le minimum de code et rejouer le même cas. Recompiler avant chaque test qui lit le dossier `docs/`. Les tests navigateur ont leur propre serveur et ignorent le dossier `.dev/`.
5. **Simplifier et relire.** Supprimer les doublons, lancer `npm run check` et relire le diff depuis le point de départ. Vérifier les deux langues, les liens directs et les modes d’interaction concernés. Documenter les limites des vérifications et joindre les preuves utiles à la revue.

Pour isoler la recherche côté données et le parcours du carrousel dans Chromium, utiliser les commandes suivantes.

```sh
node --import tsx --test --test-name-pattern "search" tests/content.test.ts
npm run build
npm run test:e2e -- --grep "carousel"
```

## Où intervenir

| Modification | Fichier |
| --- | --- |
| Texte ou renvois d’un personnage | [characters.ts](src/content/characters.ts) |
| Position d’un lieu, monde ou visite | [places.ts](src/content/places.ts) |
| Explication d’une notion | [concepts.ts](src/content/concepts.ts) |
| Traduction d’un bouton | [messages.ts](src/content/messages.ts) |
| Ordre des fiches, lieux à la une et mondes | [catalog.ts](src/content/catalog.ts) |
| Typographie, halos et boutons | [runes.css](docs/runes.css) |
| Disposition des pages et de la galerie | [style.css](docs/style.css) et [tableaux.css](docs/tableaux.css) |
| Interface des visites intégrées | [Visit.tsx](src/scenes/Visit.tsx) et [scene-runes.css](docs/media/scene-runes.css) |

## Ajouter une fiche

1. Ajouter un identifiant stable dans [ids.ts](src/content/ids.ts). Utiliser `placeIds` pour un lieu, `cast` pour un personnage ou `conceptIds` pour une notion. Choisir un identifiant court en minuscules sans accent, avec des tirets. Il détermine le nom du fichier et la clé de favori.
2. Ajouter la même clé au fichier de sa catégorie. Les types de [model.ts](src/content/model.ts) indiquent les propriétés obligatoires. Fournir `en` et `fr`. Changer le titre affiché est sans effet sur les URL.
3. Renseigner `links` avec les identifiants des fiches liées. Pour une relation dans les deux sens, ajouter aussi le lien inverse.
4. Lancer `npm run format` puis `npm run check`. Le moteur de recherche indexe les deux langues et les pages sont créées dans chaque édition.

Par exemple, pour enrichir Sunny au volume II, modifier `sunny.en.second` et `sunny.fr.second`. Vérifier ensuite [sa fiche française](https://liag-organisation.github.io/shadow-slave/fr/sunny.html#volume-2), la comparaison des volumes et le retour depuis le tableau. La première lecture reste dans les champs `summary`, `heading` et `body`.

### Personnages et tableaux

Les cartes, la fiche, les Chroniques et la galerie partagent le portrait vertical `docs/media/<film.file>.webp`. Décrire la peinture dans les deux langues de `film.alt`. La loupe ouvre l’illustration complète. Le lien du tableau lance la boucle silencieuse `<film.file>.mp4` uniquement dans la galerie. Les profils à deux périodes conservent leurs illustrations historiques dans le comparateur. La classe `.art-IDENTIFIANT` y désigne un diptyque horizontal avec le volume I à gauche et le volume II à droite.

Pour régénérer les exports depuis les PNG approuvés du carnet 03, utiliser Bash, g++ avec C++17 et FFmpeg avec libx264 et libwebp. Les noms de fichiers sont sensibles à la casse. Sans noms de personnage, le script recalcule les cinq tableaux.

```sh
bash scripts/portraits/render.sh /chemin/vers/Cohorte-AB Sunny Nephis
npm run build
npm run test:e2e -- tests/portraits.spec.ts
```

Le [rendu](scripts/portraits/atmosphere.cpp) anime uniquement la lumière, l’eau et les particules. Les masques suivent les coordonnées de chaque peinture. Vérifier les proportions du PNG avant de choisir la hauteur paire de la vidéo, puis repositionner ces masques pour tout nouveau cadrage. Chaque boucle dure sept secondes à 24 images par seconde. Contrôler le raccord, la pause, la reprise, le changement de portrait, la touche H et la préférence de mouvement réduit sur les deux éditions de `duo.html`.

### Lieux et atlas

Les coordonnées `x` et `y` sont des pourcentages depuis le coin supérieur gauche. Le monde 0 correspond au Royaume des Rêves et le monde 1 au Monde éveillé. Pour partager un repère, utiliser `pin` avec l’identifiant du lieu principal. L’ordre dans `placeIds` détermine les numéros sur la carte. La propriété `art` indique la classe CSS de l’illustration.

Le [relief](src/scenes/relief.ts) du Rivage est compilé séparément dans `docs/media/relief.js`. Conserver les mêmes coordonnées pour la carte plane, le terrain et les miniatures. Tester le zoom, le déplacement tactile, la sélection par le clavier et la perte de WebGL. Le Monde éveillé garde sa carte plane.

### Chroniques et progression de lecture

[Les chroniques](src/content/chronicles.ts) regroupent une sélection d’événements, de jalons et de relations pour les volumes I à IX. Les titres sont éditoriaux. Chaque ajout doit indiquer son premier volume lisible, proposer les deux langues et pointer vers une fiche accessible à cette étape. Pour une nouvelle fiche, vérifier aussi [le filtre de lecture](src/progress.tsx).

Le dernier volume terminé est conservé dans `rivage-reader-v1`. La valeur initiale II correspond au périmètre historique du site. Le filtre agit sur l’interface de l’encyclopédie. Les fichiers statiques et le comparateur restent publics. Vérifier les liens directs, le passage du français à l’anglais, la recherche et les visites en revenant du volume IX au volume I. Exécuter `npm run test:e2e -- tests/journey.spec.ts` après la compilation.

### Visites 3D

Les cinq scènes sont des exports Three.js autonomes. Le code React gère la fenêtre, la navigation, la comparaison et le repli sans WebGL. Les fichiers de création Blender et la compilation interne des scènes restent séparés du projet web.

Pour une nouvelle visite, étendre `SceneId` dans [model.ts](src/content/model.ts), ajouter la configuration dans [config.ts](src/scenes/config.ts) et renseigner `scene` sur la fiche. Prévoir `docs/media/ID.html` et `docs/media/ID.jpg`. Les exports actuels chargent `scene-runes.css` et `scene-language.js`. Ce dernier est généré depuis [controls.ts](src/scenes/controls.ts). Le paramètre `?lang=fr` sélectionne la langue de la scène.

La visionneuse envoie `{ conceptVisible: boolean }` quand le lecteur ouvre ou ferme la référence artistique. La Flèche renvoie `{ spireView: number }` pour les angles de 0 à 6. La visionneuse vérifie l’origine, la fenêtre émettrice et la valeur avant de modifier les liens.

À chaque changement de lieu, [la visionneuse](src/scenes/Visit.tsx) remplace l’unique iframe et retire l’image d’arrivée au signal `sceneReady`. [La partition](src/scenes/score.ts) utilise Web Audio et démarre sur une action du lecteur. Vérifier le fondu entre deux lieux, la suspension en arrière-plan et la fermeture du contexte en quittant la visite. Tester Échap avec le focus dans la scène et dans la page parente.

### Visites du Rivage oublié

Les modules GLSL de [src/scenes](src/scenes) sont intégrés dans les exports autonomes. Le test Node vérifie leur présence pour repérer les exports périmés. Pour modifier un rendu, copier le module dans le dossier de création indiqué, puis exécuter `npm run build` dans ce projet avec Node 24 et Python 3.

| Sources de création | Modules vers le dossier `view/` | Export vers `docs/media/` | Cadrages supplémentaires pour `&vue=` |
| --- | --- | --- | --- |
| Cite4 | `city-atmosphere.ts`, `city-architecture.ts` renommé `architecture.ts` | `Cite.html` → `cite.html` | `toits`, `porte`, `horizon` |
| Barrow12 | `barrow.ts` | `Ashen.html` → `ile.html` | `rivage`, `racines`, `canopee` |
| Chateau3 | `hall.ts` | `Chateau.html` → `trone.html` | `nef`, `trone`, `galerie` |
| Labyrinthe2 | `reef.ts` | `Visite.html` → `labyrinthe.html` | `bifurcation`, `hauteurs`, `submersion` |
| Fleche3 | `spire.ts` | `Visite.html` → `fleche.html` | `pied`, `entree`, `sommet`, `interieur`, `abime`, `porte` |

Conserver les balises de `scene-runes.css` et `scene-language.js` dans le document de l’encyclopédie lors du remplacement. Les noms autorisés par [config.ts](src/scenes/config.ts) sélectionnent la caméra dans le fragment de l’iframe et le fichier de secours `ID-vue.jpg`. Une valeur inconnue revient au plan initial `ID.jpg`.

Le [comparateur bilingue](src/scenes/comparison.ts) est accessible sur [la vue des Toits](https://liag-organisation.github.io/shadow-slave/preview/rivage/?lang=fr&scene=cite&vue=toits). Son script est compilé avec le site. Seule cette page charge les captures historiques de `docs/preview/rivage/`, prises depuis le commit `2b9396b` pour la Flèche et `73d9f30` pour les quatre autres lieux. Le rendu actuel utilise les images de secours dans `docs/media/`. Pour les actualiser, reprendre les sept cadrages de la Flèche ou les quatre cadrages des autres scènes dans l’ordre des boutons, en qualité HD à 1440 × 864, DPR 1, mouvement réduit et commandes masquées. Conserver la montée des eaux sur Submersion. Vérifier les liens avec `npm run test:e2e -- tests/shore.spec.ts`.

## Comparer deux rendus

Installer Chromium comme indiqué dans la section suivante. Le [script de capture](scripts/capture.ts) recompile le site et lance son serveur sur un port local libre. Exécuter la première commande avant la modification, puis les suivantes après.

```sh
npm run capture -- --label before
npm run capture -- --label after
npm run capture -- --label after-stills --fallback
```

Chaque dossier `.captures/<label>/` est local et ignoré par Git. Choisir un nom inédit à chaque exécution. Le fichier `manifest.json` indique que la série est complète. Il consigne la version de Chromium, la taille, le DPR, la préférence de mouvement, la route et le mode de chaque vue.

- **Interface.** Vérifier les coins et le halo du bouton sur l’accueil anglais, la lisibilité à 390 px en français et le cadrage de Kai dans la galerie. Compléter au clavier, au toucher et à 320 px si nécessaire.
- **Scènes.** Comparer les cinq plans initiaux et le plan Horizon de la Cité sombre à 1280 × 800, à mode identique. Contrôler les silhouettes, les contacts au sol et les textures à taille réelle. Utiliser la comparaison intégrée pour retrouver la référence artistique. Vérifier séparément les images de secours.
- **Mouvement.** Les captures utilisent le mouvement réduit. Le temps et les graines aléatoires des exports peuvent varier. Rejouer les changements de plan à vitesse normale sur l’appareil cible. Pour une optimisation, conserver le même trajet, la même résolution et la même lumière. Relever le délai de première image, puis la médiane et le 95e percentile des durées d’image à chaud. Indiquer appareil, navigateur et DPR avec les résultats.

## Compatibilité et tests

Les deux éditions partagent les clés de stockage `rivage-favoris`, `rivage-language` et `rivage-reader-v1`. Conserver les liens historiques, notamment `duo.html?de=kai#volume-2`, `atlas.html#arbre-devoreur` et `fleche-cramoisie.html?visite=fleche&vue=interieur`. Les éléments personnalisés dépendent du navigateur. Les fiches et leurs liens sont précompilés en HTML.

| Commande | Effet |
| --- | --- |
| `npm run typecheck` | Vérifie les types sans écrire de fichiers |
| `npm run build` | Contrôle les types et génère le site dans `docs/` |
| `npm test` | Contrôle les données et les liens de la dernière compilation |
| `npm run test:e2e` | Exécute les parcours Chromium sur la dernière compilation |
| `npm run check` | Vérifie le format, recompile et exécute les deux suites |
| `npm run skills:check` | Vérifie les métadonnées, les renvois et les empreintes des skills |
| `npm run preview` | Sert la version de production en local |

Pour le premier lancement des tests navigateur, exécuter `npx playwright install chromium` ou définir `CHROMIUM` avec le chemin d’un navigateur installé. Les tests utilisent le port 4189. Le serveur de développement et la prévisualisation de production utilisent tous deux le port 4173 par défaut.

## Publication

Vérifier le résultat de `git status` après `npm run check`. Inclure le code source et les sorties générées dans le même commit. Le déploiement démarre quand la branche `main` est mise à jour. GitHub Pages lit le dossier `docs/` sans exécuter npm. Garder les fichiers CSS, médias et licences de ce dossier. Pour retirer une fiche, supprimer aussi ses deux anciennes pages HTML et corriger ses renvois.
