# Form

Mise en page d'un formulaire : champs empilés avec un écart `space-6`, sur une carte `surface-raised` (padding `space-10`, rayon `radius-lg`), actions en bas à gauche. Implémenté sur `Form` de React Aria Components, qui relie la validation des champs.

- **Titre** en style `heading` (28/36), une phrase d'intro facultative en `body` `ink-muted`.
- **Champs** pleine largeur de la carte (440px max). Facultatifs marqués « (optional) », pas d'astérisque.
- **Validation** à la soumission (`validationBehavior="native"` ou `aria`) puis en direct sur le champ corrigé. En cas d'erreurs, un résumé en tête : fond `danger-soft`, icône `alert` `danger`, liens `brand-strong` vers chaque champ ; le focus va sur le résumé.
- **Actions.** `Button` `primary` pour soumettre (verbe précis : « Send message »), `tertiary` pour annuler. Pendant l'envoi, `loading` sur le bouton principal.
- **Groupes** de champs : `fieldset` avec un label de groupe en capitales.
