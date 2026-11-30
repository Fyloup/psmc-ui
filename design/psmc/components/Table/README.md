# Table

Tableau de données : en-têtes en capitales 12px `ink-subtle`, lignes de 48px séparées par des filets `line`, sans zébrures, posé sur un panneau `surface-raised` au rayon `radius-lg`. Implémenté sur `Table`, `TableHeader`, `Column`, `TableBody`, `Row`, `Cell` et `ResizableTableContainer` de React Aria Components.

- **Cellules** en `body-sm` `ink` ; valeurs secondaires en `ink-muted`. Nombres alignés à droite, chiffres tabulaires. Statuts avec une pastille de statut (fond `*-soft`, texte de la couleur de statut).
- **Tri** (`allowsSorting`) : en-tête trié en `ink` avec une flèche 14px `brand-strong` (`aria-sort` posé par React Aria).
- **Sélection** : colonne de `Checkbox` en tête, ligne choisie sur `brand-soft`, case d'en-tête indéterminée si sélection partielle. Survol : fond `surface`. Focus : anneau `brand-strong` à l'intérieur de la ligne.
- **Redimensionnement** : poignée 1px `line` qui passe en `brand-strong` au survol.
- Chargement : `ProgressBar` indéterminée sous l'en-tête ; vide : message centré `ink-subtle`.
