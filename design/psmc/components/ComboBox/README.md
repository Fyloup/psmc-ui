# ComboBox

Champ texte avec liste filtrée : on tape pour réduire les options, puis on en choisit une. Implémenté sur `ComboBox`, `Input`, `Button`, `Popover` et `ListBox` de React Aria Components.

- Contrôle `TextField` avec un bouton chevron de 36px à droite ; liste comme `Select`.
- La partie du texte qui correspond à la saisie est soulignée en `brand-strong` (pas de gras : la hiérarchie ne passe pas par la graisse).
- Aucun résultat : une ligne `ink-subtle` « No results for “…” » dans le popover.
- `allowsCustomValue` seulement si une valeur libre a du sens (ville, tag).
- Pour une liste de commandes ou une recherche globale, voyez `Autocomplete`.
