# DatePicker

Champ de date avec un calendrier en popover : `DateField` suivi d'un bouton `calendar` de 36px, calendrier dans un popover `surface-raised` au contour `line` et au rayon `radius-md`. Implémenté sur `DatePicker` et `DateRangePicker` de React Aria Components, avec `Calendar` et `RangeCalendar`.

- La saisie au clavier reste possible : le calendrier est une aide, pas le seul moyen.
- **DateRangePicker** : deux groupes de segments séparés par « – » dans le même contrôle ; popover avec `RangeCalendar`.
- Ouvert : contour `brand-strong` ; popover padding `space-4`, aligné à gauche du champ.
- Raccourcis de plage facultatifs (« Last 7 days ») : `ToggleButton` au-dessus du calendrier.
