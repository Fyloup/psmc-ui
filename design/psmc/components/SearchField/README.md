# SearchField

Champ de recherche avec une loupe `search` à gauche et un bouton d'effacement à droite quand il y a du texte. Implémenté sur `SearchField` de React Aria Components (Échap efface, Entrée soumet).

- Même contrôle que `TextField` (44px, `surface-raised`, contour `line-strong`, `radius-sm`).
- Le label peut être visuellement masqué s'il y a un contexte clair, mais il reste présent (`aria-label`).
- Bouton d'effacement : 36px rond, icône `close` `ink-subtle`, survol `brand-soft`.
- Pour une recherche avec suggestions, utilisez `ComboBox` ou `Autocomplete`.
