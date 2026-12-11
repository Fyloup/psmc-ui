# StatusBadge

Pastille de statut non interactive : pilule de `badge-height` (24px), fond `*-soft`, icône `icon-xs` et libellé en style `badge` de la couleur du statut. Ce n'est pas un composant React Aria (React Aria n'a pas de badge) : un simple `span` stylé.

- **Statuts.** `success` (« Live », icône `check`), `warning` (« At risk », `clock`), `danger` (« Blocked », `alert`), `info` (« In review », `info`, fond `brand-soft` et texte `brand-strong`). Contrastes du texte sur son fond : 5.3:1 à 6.2:1 en clair, 6.4:1 à 8.4:1 en sombre.
- **Anatomie.** Padding horizontal `space-2`, écart icône–texte `space-1`, rayon `radius-pill`. L'icône est obligatoire : la couleur ne porte jamais seule l'information.
- **Libellé** d'un ou deux mots, en anglais, sans majuscules forcées.
- **Usage.** Cellules de `Table`, méta d'une `Card` ou d'une ligne de `GridList`. Jamais cliquable : pour un filtre, utilisez `TagGroup` ; pour une étiquette technique, `TechTag`.
- **Props.** `status` (`success` | `warning` | `danger` | `info`), `children` (libellé), `icon` facultatif pour remplacer l'icône par défaut.
