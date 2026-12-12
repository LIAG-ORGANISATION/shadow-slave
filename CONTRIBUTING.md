# Guide de développement

## Premier lancement

Depuis la racine du dépôt, utiliser Node.js 24 et lancer les commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir <http://127.0.0.1:4173/shadow-slave/fr/>. Après une modification TypeScript, attendre le message de fin de compilation puis actualiser la page. Pour choisir un autre port sous Bash, utiliser `PORT=4200 npm run dev`.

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

Le tableau utilise le nom de base de `film.file` avec les extensions `.webp` et `.mp4` dans `docs/media/`. Respecter les majuscules. Décrire le cadrage avec `film.anchor` et le contenu de l’image dans `film.alt`. Les fiches à deux périodes utilisent aussi un diptyque horizontal avec deux moitiés de même taille. Le volume I est à gauche. Associer son image à la classe CSS `.art-IDENTIFIANT`. Pour une fiche limitée au volume II, suivre la structure de Kai et ajouter le style de sa carte.

### Lieux et atlas

Les coordonnées `x` et `y` sont des pourcentages depuis le coin supérieur gauche. Le monde 0 correspond au Royaume des Rêves et le monde 1 au Monde éveillé. Pour partager un repère, utiliser `pin` avec l’identifiant du lieu principal. L’ordre dans `placeIds` détermine les numéros sur la carte. La propriété `art` indique la classe CSS de l’illustration.

### Visites 3D

Les cinq scènes sont des exports Three.js autonomes. Le code React gère la fenêtre, la navigation, la comparaison et le repli sans WebGL. Les fichiers de création Blender et la compilation interne des scènes restent séparés du projet web.

Pour une nouvelle visite, étendre `SceneId` dans [model.ts](src/content/model.ts), ajouter la configuration dans [config.ts](src/scenes/config.ts) et renseigner `scene` sur la fiche. Prévoir `docs/media/ID.html` et `docs/media/ID.jpg`. Les exports actuels chargent `scene-runes.css` et `scene-language.js`. Ce dernier est généré depuis [controls.ts](src/scenes/controls.ts). Le paramètre `?lang=fr` sélectionne la langue de la scène.

La visionneuse envoie `{ conceptVisible: boolean }` quand le lecteur ouvre ou ferme la référence artistique. La Flèche renvoie `{ spireView: number }` pour les angles de 0 à 6. La visionneuse vérifie l’origine, la fenêtre émettrice et la valeur avant de modifier les liens.

## Compatibilité et tests

Les deux éditions partagent les clés de stockage `rivage-favoris` et `rivage-language`. Conserver les liens historiques, notamment `duo.html?de=kai#volume-2`, `atlas.html#arbre-devoreur` et `fleche-cramoisie.html?visite=fleche&vue=interieur`. Les éléments personnalisés dépendent du navigateur. Les fiches et leurs liens sont précompilés en HTML.

| Commande | Effet |
| --- | --- |
| `npm run typecheck` | Vérifie les types sans écrire de fichiers |
| `npm run build` | Contrôle les types et génère le site dans `docs/` |
| `npm test` | Contrôle les données et les liens de la dernière compilation |
| `npm run test:e2e` | Exécute les parcours Chromium sur la dernière compilation |
| `npm run check` | Vérifie le format, recompile et exécute les deux suites |
| `npm run preview` | Sert la version de production en local |

Pour le premier lancement des tests navigateur, exécuter `npx playwright install chromium` ou définir `CHROMIUM` avec le chemin d’un navigateur installé. Les tests utilisent le port 4189. Le serveur de développement et la prévisualisation de production utilisent tous deux le port 4173 par défaut.

## Publication

Vérifier le résultat de `git status` après `npm run check`. Inclure le code source et les sorties générées dans le même commit. Le déploiement démarre quand la branche `main` est mise à jour. GitHub Pages lit le dossier `docs/` sans exécuter npm. Garder les fichiers CSS, médias et licences de ce dossier. Pour retirer une fiche, supprimer aussi ses deux anciennes pages HTML et corriger ses renvois.
