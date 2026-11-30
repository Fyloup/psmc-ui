# GridList

Liste interactive dont chaque ligne peut contenir des actions (boutons, cases) : lignes de 60px sur un panneau `surface-raised` au rayon `radius-lg`. Implémentée sur `GridList` et `GridListItem` de React Aria Components (flèches entre lignes et entre actions).

- **Ligne.** Média 40px `brand-soft` facultatif, titre `body-sm` `ink`, méta `caption` `ink-subtle`, actions `IconButton` `tertiary` `sm` à droite.
- **Sélection** (`selectionMode`) : `Checkbox` en tête de ligne, ligne choisie sur `brand-soft`. Survol : fond `surface`. Focus : anneau `brand-strong` à l'intérieur.
- **Grille de cartes** : même composant avec `layout="grid"` ; chaque élément est alors une `Card` compacte.
- Glisser-déposer pour réordonner : `useDragAndDrop` de React Aria, indicateur d'insertion de 2px `brand-strong`.
- État vide : `renderEmptyState`, texte `ink-subtle` et une action.
