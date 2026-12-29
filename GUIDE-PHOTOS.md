# Ajouter des photos

1. Place les photos dans le dossier correspondant :
   - `Photos/Auto/` pour les voitures.
   - `Photos/Paysages/` pour les paysages.
   - `Photos/Mouvement/Course à pied/` pour la course.
   - `Photos/Mouvement/Football/` pour le football.
   - `Photos/Mouvement/Ping-pong/` pour le tennis de table.
2. Garde les originaux dans `Photos/` et ajoute les versions web dans `Photos-web/`, en conservant les mêmes sous-dossiers et avec les suffixes `-800.jpg` et `-1800.jpg`. Dans le tableau `catalog` de `script.js`, utilise le chemin `-1800.jpg` pour `src` et `-800.jpg` pour `smallSrc`. Toutes les entrées apparaissent dans la galerie. Pour afficher une photo dans le carrousel « 01 », ajoute `showInPreview: true`.
3. Pour un nouvel univers, crée un dossier sous `Photos/Mouvement/` et utilise son nom dans le champ `category` de `script.js`.
4. Publie les dossiers `Photos/` et `Photos-web/`, ainsi que `styles.css`, `script.js`, `site.html` et `index.html`.

Pour changer le dernier shooting :

1. Remplace les photos du dossier `events/` par celles du nouvel événement.
2. Crée les versions web `-800.jpg` et `-1800.jpg` dans `events-web/`, avec les mêmes noms de base.
3. Remplace la liste `eventPhotos` au début de `evenement.js`.
4. Modifie le titre, la date, la photo de couverture et le nombre de photos dans `evenement.html` et dans la section 03 de `site.html`.

Formats acceptés : JPG, JPEG, PNG, WebP, AVIF et GIF. Un site statique ne peut pas découvrir automatiquement les fichiers d'un dossier ; la liste dans `script.js` doit donc être actualisée à la main.

Le champ facultatif `focus` règle le cadrage : `""` centre l'image, `"haut"` remonte le sujet, `"bas"` le descend. Il agit sur les vignettes du carrousel et de la galerie.
