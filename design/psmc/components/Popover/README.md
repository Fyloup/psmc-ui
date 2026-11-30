# Popover

Surface flottante ancrée à un déclencheur, pour un contenu court et interactif : `surface-raised`, contour 1px `line` (à la place d'une ombre), rayon `radius-md`, padding `space-6`. Implémenté sur `DialogTrigger`, `Popover` et `Dialog` de React Aria Components (positionnement et retournement automatiques).

- Titre en `body` `ink`, texte en `body-sm` `ink-muted`, une action au plus.
- Listes (`Select`, `Menu`, `ComboBox`) : même surface avec un padding `space-2`.
- Écart de 6px avec le déclencheur. Pas de flèche.
- Aperçu au survol d'un lien (`PreviewTrigger` dans React Aria) : même surface, contenu non interactif. Vérifiez son API dans la documentation React Aria avant de l'utiliser.
- Pour un simple libellé, utilisez `Tooltip` ; pour bloquer l'interface, `Modal`.
