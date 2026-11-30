# Modal

Fenêtre modale centrée sur un voile `scrim` : carte `surface-raised` de 480px, rayon `radius-lg`, padding `space-8`, sans ombre. Implémentée sur `DialogTrigger`, `ModalOverlay`, `Modal` et `Dialog` de React Aria Components (piège du focus, Échap, retour du focus au déclencheur).

- **Titre** en style `heading` (28/36) `ink` avec `slot="title"`. Bouton de fermeture `IconButton` `tertiary` `sm` `close` en haut à droite.
- **Corps** en `body` `ink-muted`. **Actions** alignées à droite : `secondary` pour annuler, `primary` pour confirmer, avec un verbe précis (« Delete project », pas « OK »).
- **Alerte** (`role="alertdialog"`) : pas de fermeture en cliquant hors de la fenêtre (`isDismissable` désactivé), action destructive nommée explicitement, sans couleur rouge.
- Tailles : 480px (confirmation), 640px (formulaire). Plus grand ou sur mobile : `Sheet`.
- Animation d'entrée en fondu + 8px de translation, coupée si le système demande moins d'animations.
