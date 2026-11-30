# Select

Liste déroulante pour choisir une option parmi plusieurs : déclencheur au look `TextField` avec un chevron `chevron-down`, liste dans un popover `surface-raised` au contour `line` et au rayon `radius-md`. Implémenté sur `Select`, `SelectValue`, `Button`, `Popover` et `ListBox` de React Aria Components.

- **Déclencheur.** 44px, valeur en `body` `ink`, placeholder `ink-subtle` (« Select a country »), chevron 18px `ink-subtle` qui pivote à l'ouverture ; ouvert, contour `brand-strong`.
- **Options.** 40px, `body-sm`, rayon `radius-sm`, survol et focus clavier sur fond `brand-soft`, option choisie marquée d'une coche `brand-strong` à droite. Option désactivée en `ink-subtle`. Sections avec un titre en capitales 12px et un filet `line`.
- **Popover** aussi large que le déclencheur, padding `space-2`, 320px de haut maximum puis défilement.
- 5 à 15 options. Moins : `RadioGroup`. Plus, ou avec recherche : `ComboBox`.
