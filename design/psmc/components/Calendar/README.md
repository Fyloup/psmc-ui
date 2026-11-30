# Calendar

Calendrier mensuel : en-tête avec le mois en `body` `ink` entre deux `IconButton` `tertiary` `sm`, jours de la semaine en capitales 12px `ink-subtle`, jours ronds de 40px en chiffres tabulaires. Implémenté sur `Calendar`, `RangeCalendar`, `CalendarGrid` et `CalendarCell` de React Aria Components.

- **Jour.** `ink`, 14px. Survol : fond `brand-soft`. Aujourd'hui : cercle 1.5px `brand-strong`. Sélectionné : fond `brand`, texte `on-brand`. Focus : anneau `brand-strong` décalé de 2px. Hors du mois : `ink-subtle`. Indisponible (`isDateUnavailable`) : `ink-subtle` barré.
- **RangeCalendar** : bande `brand-soft` continue entre les deux dates, extrémités en `brand`.
- Plusieurs mois (`visibleDuration={{ months: 2 }}`) côte à côte avec un écart `space-8`.
- Sur `surface-raised` (popover ou carte), jamais directement sur la grille du fond.
