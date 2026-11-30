# Menu

Liste d'actions qui s'ouvre depuis un bouton, dans un popover `surface-raised` au contour `line` et au rayon `radius-md`. Implémenté sur `MenuTrigger`, `Menu`, `MenuItem`, `MenuSection` et `SubmenuTrigger` de React Aria Components.

- **Déclencheur.** Un `Button` ou un `IconButton` (`more` pour les actions secondaires d'un élément).
- **Éléments.** 40px de haut, texte `body-sm` `ink`, icône 18px `ink-subtle` facultative à gauche, raccourci clavier en `mono` 12px `ink-subtle` à droite. Survol et focus : fond `brand-soft`.
- **Sections.** Titre en capitales 12px `ink-subtle`, séparées par un filet `line`.
- **Sélection** (`selectionMode`) : coche `brand-strong` à droite de l'élément choisi.
- **Sous-menu** : chevron `chevron-right` à droite.
- **Action destructive** : pas de rouge dans le menu (une seule couleur) ; libellé explicite (« Delete project ») et confirmation par un `Modal`.
