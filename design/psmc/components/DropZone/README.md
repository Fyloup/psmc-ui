# DropZone

Zone de dépôt de fichiers au contour pointillé 1.5px `line-strong` et au rayon `radius-lg`, avec un bouton pour choisir les fichiers. Implémentée sur `DropZone` et `FileTrigger` de React Aria Components.

- **Contenu.** Icône `upload` 24px `brand-strong`, titre `body` `ink` (« Drop your CV here »), consigne `caption` `ink-subtle` (types et taille maximale), puis `FileTrigger` avec un `Button` `secondary` `sm` « Choose file ». Le bouton reste obligatoire : le glisser-déposer n'est pas accessible à tous.
- **Survol de dépôt** (`isDropTarget`) : contour plein `brand-strong` et fond `brand-soft`.
- **Focus** : anneau `brand-strong` 2px décalé de 2px. **Erreur** (mauvais type) : contour `danger` et message `danger` sous la zone.
- **FileTrigger seul** : un `Button` qui ouvre le sélecteur de fichiers, quand il n'y a pas de place pour une zone.
