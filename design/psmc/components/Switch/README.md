# Switch

Interrupteur pour un réglage qui prend effet immédiatement : piste pilule de 44×24px. Éteint : piste `surface-raised` au contour `line-strong` et pastille `ink-subtle`. Allumé : piste `brand` et pastille `on-brand` à droite. Implémenté sur `Switch` de React Aria Components.

- Libellé à droite, `body-sm` `ink`, qui nomme le réglage (« Email notifications »), jamais l'action (« Turn on »).
- Pas de bouton « Enregistrer » à côté : si le changement doit être validé, utilisez `Checkbox`.
- États : survol contour `ink-subtle`, focus anneau `brand-strong`, désactivé contour `line` et pastille `line-strong`.
- L'animation de la pastille est coupée quand le système demande moins d'animations.
