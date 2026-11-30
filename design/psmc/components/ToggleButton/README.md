# ToggleButton

Bouton à deux états (activé / désactivé), en pilule de 36px au contour `line-strong` ; activé, il se remplit de `brand-soft` avec contour et texte `brand-strong`. Implémenté sur `ToggleButton` et `ToggleButtonGroup` de React Aria Components.

- **ToggleButton** seul : filtres, « Favori », options qu'on active ou désactive. Libellé qui ne change pas avec l'état ; l'état est porté par `aria-pressed`.
- **ToggleButtonGroup** (contrôle segmenté) : un conteneur pilule `surface-raised` au contour `line-strong`, segments sans contour. `selectionMode="single"` pour choisir une vue (liste / grille), `multiple` pour des options cumulables. 2 à 5 segments, libellés courts ou icônes avec `aria-label`.
- **États.** Survol : contour `ink-subtle`. Focus : anneau `brand-strong` 2px décalé de 2px. Désactivé : contour `line`, texte `ink-subtle`.
- Taille unique 36px (le groupe fait 42px) : réservé aux barres d'outils et filtres. Pour une action, utilisez `Button`.
