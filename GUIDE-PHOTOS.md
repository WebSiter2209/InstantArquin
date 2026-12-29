# Ajouter des photos

1. Place les photos dans le dossier correspondant :
   - `Photos/Auto/` pour les voitures.
   - `Photos/Paysages/` pour les paysages.
   - `Photos/Mouvement/Course à pied/` pour la course.
   - `Photos/Mouvement/Football/` pour le football.
   - `Photos/Mouvement/Ping-pong/` pour le tennis de table.
2. Ajoute une entrée pour chaque photo dans le tableau `catalog` au début de `script.js`, avec son chemin, son univers et son groupe. Toutes les entrées apparaissent dans la galerie. Pour afficher une photo dans le carrousel « 01 », ajoute `showInPreview: true`.
3. Pour un nouvel univers, crée un dossier sous `Photos/Mouvement/` et utilise son nom dans le champ `category` de `script.js`.
4. Publie les dossiers `Photos/`, `styles.css`, `script.js`, `site.html` et `index.html` ensemble.

Formats acceptés : JPG, JPEG, PNG, WebP, AVIF et GIF. Un site statique ne peut pas découvrir automatiquement les fichiers d'un dossier ; la liste dans `script.js` doit donc être actualisée à la main.

Le champ facultatif `focus` règle le cadrage : `""` centre l'image, `"haut"` remonte le sujet, `"bas"` le descend. Il agit sur les vignettes du carrousel et de la galerie.
