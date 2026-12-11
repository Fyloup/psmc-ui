# GridList

Liste interactive dont chaque ligne peut contenir des actions (boutons, cases) : lignes de 60px sur un panneau `surface-raised` au rayon `radius-lg`. Implémentée sur `GridList` et `GridListItem` de React Aria Components (flèches entre lignes et entre actions).

- **Ligne.** Média 40px `brand-soft` facultatif, titre `body-sm` `ink`, méta `caption` `ink-subtle`, actions `IconButton` `tertiary` `sm` à droite.
- **Sélection** (`selectionMode`) : `Checkbox` en tête de ligne, ligne choisie sur `brand-soft`. Survol : fond `surface`. Focus : anneau `brand-strong` à l'intérieur.
- **Grille** (`layout="grid"`, flèches dans les deux directions) : les éléments ne sont plus posés sur un panneau commun ; chacun est une carte compacte posée sur la page.
  - Colonnes : `repeat(auto-fill, minmax(grid-item-min-width, 1fr))` (240px minimum, les colonnes se partagent la ligne), écart `space-4`.
  - Élément : fond `surface-raised`, rayon `radius-lg`, padding `space-4`, contour `border-thin` transparent. Média en haut, proportion `grid-item-media-ratio` (4/3), rayon `radius-sm`, fond `brand-soft` avec une icône `icon-xl` `brand-strong` ou une image. Sous le média, écart `space-3` : titre `body-sm` `ink` et méta `caption` `ink-subtle` à gauche, `IconButton` `tertiary` `sm` `more` à droite.
  - Sélection : `Checkbox` posée sur le coin haut gauche du média (à `space-6` des bords de la carte) ; élément choisi sur fond `brand-soft`, contour `brand-strong`, média qui passe en `surface-raised`.
  - Survol : contour `line-strong`. Focus : anneau `brand-strong` de `focus-ring-width` décalé de `focus-ring-offset` à l'extérieur de la carte (pas à l'intérieur comme en liste). Désactivé : titre `ink-subtle`.
  - Glisser-déposer : indicateur vertical de `drop-indicator` `brand-strong` centré dans l'écart entre deux éléments.
  - Pour un contenu riche (description, tags, plusieurs actions), utilisez des `Card` dans une grille CSS plutôt qu'une GridList.
- Glisser-déposer pour réordonner : `useDragAndDrop` de React Aria, indicateur d'insertion de 2px `brand-strong`.
- État vide : `renderEmptyState`, texte `ink-subtle` et une action.
