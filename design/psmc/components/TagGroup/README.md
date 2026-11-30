# TagGroup

Groupe de tags interactifs (sélectionnables ou supprimables) : pilules de 32px au contour 1px `line-strong`, texte `tag` `ink`. Implémenté sur `TagGroup`, `TagList` et `Tag` de React Aria Components.

- **Différent de `TechTag`** : `TechTag` (contour pointillé) est une annotation non interactive ; `TagGroup` sert aux filtres et aux valeurs qu'on retire.
- **Sélection** (`selectionMode`) : tag choisi sur fond `brand-soft`, contour et texte `brand-strong`.
- **Suppression** (`onRemove`) : bouton `close` de 24px à droite, survol `brand-soft` ; Retour arrière supprime le tag focalisé.
- Label de groupe en capitales au-dessus, état vide en `caption` `ink-subtle` (`renderEmptyState`).
