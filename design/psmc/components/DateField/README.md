# DateField

Champ de date ou d'heure saisi segment par segment (jour, mois, année ; heures, minutes), chiffres tabulaires. Implémenté sur `DateField`, `TimeField`, `DateInput` et `DateSegment` de React Aria Components ; l'ordre des segments suit la locale.

- Contrôle `TextField` (44px, `surface-raised`, contour `line-strong`).
- Segment vide : placeholder `ink-subtle` (jj/mm/aaaa). Segment focalisé : fond `brand-soft`, texte `brand-strong`, rayon `radius-xs`. Séparateurs en `ink-subtle`.
- Validation (`minValue`, `maxValue`, `isDateUnavailable`) : contour `danger` et message comme `TextField`.
- Avec un calendrier : `DatePicker`.
