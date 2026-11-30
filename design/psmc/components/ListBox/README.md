# ListBox

Liste d'options sélectionnables affichée en permanence (pas dans un popover) : même rendu d'option que `Select`, sur un panneau `surface-raised` au rayon `radius-lg`. Implémentée sur `ListBox`, `ListBoxItem` et `ListBoxSection` de React Aria Components.

- Options de 40px (ou deux lignes avec une description `caption` `ink-subtle`), rayon `radius-sm`, survol et focus sur `brand-soft`, choix marqué d'une coche `brand-strong`.
- `selectionMode="single"` ou `"multiple"` ; en multiple, la coche reste à droite de chaque élément choisi.
- Sections : titre en capitales 12px `ink-subtle`.
- Focus clavier visible (`focus-visible`) : anneau `brand-strong` 2px à l'intérieur de l'option.
- Pour des lignes avec plusieurs actions, utilisez `GridList`.
