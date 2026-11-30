# Checkbox

Case à cocher de 20px au contour 1.5px `line-strong` et au rayon `radius-xs` ; cochée, elle se remplit de `brand` avec une coche `on-brand`. Implémenté sur `Checkbox` et `CheckboxGroup` de React Aria Components.

- **Libellé** à droite, `body-sm` `ink`, toute la ligne est cliquable (32px de haut minimum).
- **CheckboxGroup** : un label de groupe en capitales, les cases empilées (écart `space-1`) ou en ligne, `description` et `errorMessage` comme `TextField`.
- **Indéterminé** (`isIndeterminate`) : fond `brand` avec un tiret, pour une case « tout sélectionner » partielle.
- **États.** Survol : contour `ink-subtle`. Focus : anneau `brand-strong` 2px décalé de 2px autour de la case. Invalide : contour `danger`. Désactivé : contour `line`, texte `ink-subtle` (cochée : fond `line`, coche `ink-muted`).
- Pour un réglage qui s'applique tout de suite, utilisez `Switch`.
