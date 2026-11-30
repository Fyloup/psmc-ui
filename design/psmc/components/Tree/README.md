# Tree

Arborescence dépliable (fichiers, catégories) : lignes de 36px, indentation de 20px par niveau, chevron `chevron-right` qui pivote de 90° à l'ouverture. Implémenté sur `Tree`, `TreeItem` et `TreeItemContent` de React Aria Components (flèches gauche / droite pour plier et déplier).

- Icône 18px `ink-subtle` (`folder`, `file`) facultative, libellé `body-sm` `ink`.
- Survol : fond `surface`. Sélection : fond `brand-soft`. Focus : anneau `brand-strong` à l'intérieur.
- Actions par ligne possibles (`IconButton` `tertiary` `sm` au survol), comme `GridList`.
- Pour une navigation de site, utilisez `NavigationTree`.
