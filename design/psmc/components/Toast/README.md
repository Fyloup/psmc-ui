# Toast

Notification temporaire en bas à droite de l'écran : carte `surface-raised` au contour `line` et au rayon `radius-md`, icône de statut 20px, titre `body-sm` `ink`, description `ink-muted`. Implémenté sur `ToastRegion`, `Toast` et `ToastQueue` de React Aria Components (API encore marquée instable : `UNSTABLE_Toast`).

- **Statuts.** Information : icône `info` `brand-strong`. Succès : `check-circle` `success`. Erreur : `alert` `danger`. La couleur n'est que sur l'icône, pas sur la carte (pas de carte à bordure colorée).
- Une action au plus, en `Button` `tertiary` `sm` (« Undo ») ; fermeture `close` à droite.
- Disparition automatique après 5s pour l'information et le succès, jamais pour une erreur ou un toast avec action.
- Pile de 3 toasts maximum, écart `space-3`, 380px de large.
