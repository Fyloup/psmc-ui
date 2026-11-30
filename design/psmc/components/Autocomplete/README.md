# Autocomplete

Recherche avec résultats filtrés affichés dans le même panneau, pour une palette de commandes ou une recherche dans un menu. Implémenté sur `Autocomplete` de React Aria Components, qui relie un `SearchField` à un `Menu` ou une `ListBox`.

- **Palette** : panneau `surface-raised` de 480px au contour `line` et au rayon `radius-md`, souvent ouvert dans un `Modal` avec ⌘K. En tête, le champ de recherche sans contour (52px, loupe `ink-subtle`, filet `line` en dessous), puis les résultats groupés par sections.
- Résultats : éléments de `Menu` (icône, libellé, raccourci `mono`), correspondance soulignée `brand-strong`, élément actif sur `brand-soft`.
- Pied de panneau facultatif : raccourcis (↑↓ pour naviguer, ↵ pour ouvrir) en `caption` `ink-subtle`.
- Le focus reste dans le champ ; les flèches déplacent l'élément actif (React Aria le gère).
