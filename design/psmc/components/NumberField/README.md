# NumberField

Champ numérique avec boutons − et + intégrés, chiffres tabulaires. Implémenté sur `NumberField` de React Aria Components (flèches haut / bas, formatage par `formatOptions` et la locale).

- Contrôle de 44px comme `TextField` ; boutons `minus` et `plus` de 36px à droite, séparés par un filet `line`.
- `formatOptions` pour les unités, devises et pourcentages : la valeur affichée est formatée (« 1 250 € »), jamais une unité écrite dans le label.
- Un bouton atteint la borne (`minValue`, `maxValue`) : il passe en `line-strong` et devient inactif.
- Largeur courte (120 à 200px).
