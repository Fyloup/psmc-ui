# Tooltip

Infobulle qui nomme une action, surtout pour les boutons icône : fond `ink`, texte `caption` (12px) `surface`, rayon `radius-sm`, petite flèche. Implémentée sur `TooltipTrigger`, `Tooltip` et `OverlayArrow` de React Aria Components (apparaît au survol après un délai et au focus clavier).

- Texte de 1 à 6 mots, sans ponctuation finale. Jamais d'information indispensable ni d'élément interactif dedans : utilisez `Popover`.
- Les couleurs s'inversent avec le thème (`ink` clair en sombre), contraste 10:1 en clair et 15:1 en sombre.
- `IconButton` affiche déjà son `label` en infobulle : utilisez ce `Tooltip` pour la remplacer par la version stylée.
