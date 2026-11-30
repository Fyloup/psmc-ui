# Toolbar

Rangée d'actions compactes regroupées dans une pilule `surface-raised` au contour `line`, avec des séparateurs verticaux `line`. Implémenté sur `Toolbar` de React Aria Components (navigation aux flèches, un seul arrêt de tabulation).

- Contient des `IconButton` `tertiary` `sm`, des `ToggleButton` et des `Separator` verticaux. Un bouton bascule activé prend un disque `brand-soft`.
- Chaque bouton icône a un `label` (nom accessible et infobulle `Tooltip`).
- Pas plus de 8 actions ; au-delà, regroupez le reste dans un `Menu` derrière `more`.
- Donnez un `aria-label` à la barre (« Text formatting »).
