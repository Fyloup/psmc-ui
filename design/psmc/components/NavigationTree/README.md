# NavigationTree

Navigation latérale hiérarchique d'une application ou d'une documentation : éléments pilule de 40px, page courante sur fond `brand-soft` en `brand-strong`. Implémentée sur `NavigationTree` de React Aria Components (composant récent : vérifiez son API dans la documentation React Aria avant de l'implémenter).

- Groupes titrés en capitales 12px `ink-subtle`. Éléments `body-sm` `ink-muted` avec icône 18px `ink-subtle` facultative ; survol : fond `surface-raised` et texte `ink`.
- Page courante (`aria-current="page"`) : fond `brand-soft`, texte et icône `brand-strong`.
- Sous-pages de 36px indentées sous leur parent ; le parent dépliable a un chevron `chevron-down` à droite.
- 260px de large ; sur mobile, la navigation passe dans un `Sheet`.
