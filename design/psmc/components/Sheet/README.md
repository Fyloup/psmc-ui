# Sheet

Panneau qui glisse depuis le bord de l'écran (droite sur ordinateur, bas sur mobile) : `surface-raised`, rayon `radius-lg` sur les coins intérieurs, padding `space-8`, sur un voile `scrim`. Implémenté sur `Sheet` de React Aria Components (composant récent : vérifiez son API dans la documentation React Aria avant de l'implémenter ; à défaut, `ModalOverlay` + `Modal` positionnés en bord d'écran).

- **Latéral** (400px) : formulaires longs, détails d'un élément, filtres. Titre `heading`, fermeture `close` en haut à droite, pied collé en bas avec filet `line` et actions à droite.
- **Bas** (mobile) : pleine largeur, poignée de 40×4px `line-strong` centrée en haut, glisser vers le bas pour fermer.
- Navigation mobile : `NavigationTree` dans un `Sheet` latéral gauche.
