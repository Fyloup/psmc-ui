# Disclosure

Section qui se plie et se déplie, séparée par des filets `line` : titre en `description` (18/30) `ink` et une croix `plus` `brand-strong` à droite qui pivote de 45° pour devenir un × à l'ouverture, en écho à la croix du logo. Implémenté sur `Disclosure`, `DisclosureGroup` et `DisclosurePanel` de React Aria Components.

- **DisclosureGroup** (accordéon) : filet en haut de chaque section et en bas du groupe. `allowsMultipleExpanded` si les sections sont indépendantes.
- Panneau en `body-sm` `ink-muted`, `space-6` en dessous, 640px de large maximum.
- Focus : anneau `brand-strong` autour du titre. Rotation coupée si le système demande moins d'animations.
- Pour des questions fréquentes, des détails techniques, des filtres secondaires. Pas pour cacher du contenu essentiel.
