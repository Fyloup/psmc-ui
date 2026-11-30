# ProgressBar

Avancement d'une tâche : piste de 4px `line`, remplissage `brand`, label et pourcentage au-dessus. Implémentée sur `ProgressBar` de React Aria Components.

- **Déterminée** : valeur connue, pourcentage ou « 3 of 8 files » à droite.
- **Indéterminée** (`isIndeterminate`) : segment de 30 % qui parcourt la piste, ralenti si le système demande moins d'animations. Pas de valeur affichée.
- Sous l'en-tête d'un `Table` ou en haut d'un panneau pendant un chargement ; dans un bouton, utilisez plutôt `loading`.
