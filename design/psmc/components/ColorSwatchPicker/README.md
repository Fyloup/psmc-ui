# ColorSwatchPicker

Nuancier : choix parmi des couleurs prédéfinies, carrés de 32px au rayon `radius-sm` avec un liseré sombre à 16 % pour séparer les couleurs claires du fond. Implémenté sur `ColorSwatchPicker`, `ColorSwatchPickerItem` et `ColorSwatch` de React Aria Components.

- Couleur choisie : anneau `brand-strong` de 2px décalé de 2px (le même que le focus, car la sélection suit le focus). Survol : légère mise à l'échelle (1.08).
- Grille de 6 colonnes, écart `space-2`. Chaque pastille a un nom accessible (React Aria le dérive de la couleur ; passez `colorName` pour un nom métier).
- **ColorSwatch** seul : pastille d'aperçu, 20 ou 32px.
