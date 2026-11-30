# TextField

Champ de saisie d'une ligne (ou plusieurs avec `TextArea`) : label en capitales au-dessus, contrôle de 44px sur `surface-raised`, contour 1px `line-strong`, rayon `radius-sm`. Implémenté sur `TextField`, `Label`, `Input`, `TextArea`, `Text slot="description"` et `FieldError` de React Aria Components.

- **Anatomie.** `label` (style `label`, `ink-subtle`), contrôle (texte `body` 16px `ink`, placeholder `ink-subtle`), `description` (`caption`, `ink-subtle`), `errorMessage` (`caption`, `danger`, icône `alert` 16px). Écart de `space-2` entre chaque.
- **Obligatoire / facultatif.** Pas d'astérisque : marquez les champs facultatifs avec « (optional) » dans le label.
- **États.** Survol : contour `ink-subtle`. Focus : contour `brand-strong` et anneau 2px décalé de 2px. Invalide (`isInvalid` ou validation) : contour `danger` et message d'erreur. Désactivé : fond transparent, contour `line`, texte `ink-subtle`. Lecture seule : comme le défaut, sans curseur texte.
- **Préfixe / suffixe.** Icône 18px `ink-subtle` ou bouton intégré (`Group` de React Aria) dans le contrôle.
- **TextArea.** 112px minimum, redimensionnable verticalement.
- **Largeur.** Adaptée à la donnée attendue (code postal court, e-mail long), jamais pleine page au-delà de 480px.
