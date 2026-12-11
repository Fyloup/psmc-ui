# PSMC — design system

Le système visuel de Philippe Sirvente-Maroto, développeur full stack et designer produit, tiré du logo **Bloc suisse**. Son registre est un minimalisme suisse appliqué à l'interface : une grille visible, une seule couleur d'accent, beaucoup d'air et une typographie très lisible qui hiérarchise par la taille et la casse plutôt que par la graisse. Le système est générique : il ne contient aucun élément propre à un projet.

## Principes

- **Une seule couleur.** `brand` (#2462F2) est la couleur du logo et du bouton principal. Tout le reste est en gris chauds-verts (`surface`, `ink`, `line`). N'ajoutez pas de couleur d'accent par projet : un bouton principal est toujours `brand`. Seule exception, les couleurs de statut (`success`, `warning`, `danger`), réservées aux retours d'information.
- **La grille se voit.** Le fond `surface` porte une grille de croix `grid-mark` à 60 % d'opacité : des croix de `grid-cross` (20px) au pas `grid-pitch` (208px), centrée sur la page. C'est la signature : elle rappelle les repères de coupe et la croix du logo.
- **Des surfaces, pas des ombres.** Les cartes `surface-raised` sont posées à plat sur `surface`, avec un rayon `radius-lg`. Aucune ombre portée.
- **Le pointillé pour la technique.** Les tags ont une bordure pointillée `line`, comme une annotation de plan.
- **La hiérarchie par la casse.** Les labels et méta sont en capitales espacées (`label`), les titres sont grands mais de graisse normale.

## Contenu et ton

Les textes d'interface sont en anglais. Les phrases sont courtes, factuelles, chiffrées et sans superlatif.

- À faire : commencer par ce qui a été livré, avec un chiffre quand il existe (« Deployed to 18,000 employees. »).
- À faire : des puces qui commencent par un nom ou un verbe d'action.
- À éviter : les points d'exclamation, les emoji, « passionate », « innovative ».
- Les labels sont en capitales et séparés par un tiret : `PRODUCT DESIGNER - ORGANISATION`.

## Fondations visuelles

- **Couleurs** : voir les tokens. Pour le texte, sur `surface` on utilise `ink`, `ink-muted`, `ink-subtle` et `brand-strong`. Le bleu `brand` en petite taille n'est lisible que sur `surface-raised` (4.1:1 sur `surface`, insuffisant sous 24px). `grid-mark` ne sert qu'aux croix du fond.
- **Typographie** : Atkinson Hyperlegible Next pour tout le texte et Atkinson Hyperlegible Mono pour le code et les valeurs techniques, chargées depuis Google Fonts. L'échelle va de `display` (64px) à `caption` (12px) ; `heading` (28/36) pour les titres de dialogue et de formulaire ; `button-sm` (13px, 500) et `button-lg` (16px, 500) pour les boutons sm et lg ; `overline` (12px, 500, capitales espacées) pour les en-têtes de liste, de tableau et de calendrier ; `button` (14px, 500) pour les boutons, `tag` (13px) pour les tags, `description` (18/30) pour le texte d'introduction d'une carte.
- **Espacement** : une échelle de 4 en 4 (`space-1` à `space-20`). Les cartes ont un padding `space-10` et les sections sont séparées de `space-16`.
- **Dimensions** : la famille `size` donne les tailles de composants, `layout` leurs largeurs par défaut et `stroke` les épaisseurs de trait, l'anneau de focus et les soulignements (hauteurs de contrôle `control-sm` 36px, `control-md` 44px, `control-lg` 52px ; contours `border-thin` 1px et `border-strong` 1.5px ; anneau de focus `focus-ring-width` et `focus-ring-offset` 2px ; icônes `icon-xs` à `icon-xl`). Aucune valeur en dur dans le CSS d'un composant : un token d'espacement, de rayon, de taille, de mise en page, de trait ou d'opacité ; une valeur négative ou dérivée s'écrit avec `calc()` sur un token. Restent écrits en dur, car ce ne sont pas des tailles : l'épaisseur de trait des icônes SVG (1.75, 2.5 pour la coche) et les durées d'animation (0.15s, 0.2s, 0.8s).
- **Rayons** : `radius-pill` pour tout ce qui se clique, `radius-lg` pour les cartes, panneaux et dialogues, `radius-md` pour les surfaces flottantes et les coins du logo, `radius-sm` pour les champs, `radius-xs` pour les cases à cocher.
- **Thèmes** : deux thèmes, `light` et `dark`. Le thème est un choix du code, jamais du système du visiteur : `light` par défaut, `dark` seulement quand le code pose `data-theme="dark"` sur `<html>`. La préférence `prefers-color-scheme` est ignorée ; un projet qui veut la suivre, ou proposer un sélecteur, écrit cette logique lui-même et pose l'attribut. Chaque thème fixe la propriété CSS `color-scheme` correspondante pour que les contrôles natifs suivent. Tous les tokens couleur ont une valeur par thème ; utilisez toujours les tokens, jamais de valeurs en dur, et le thème suit. `brand` (la couleur du logo) et `on-brand` ne changent pas. En sombre, `brand` n'est jamais utilisé en texte (3.4:1) : tout texte, contour ou focus bleu passe par `brand-strong` (#8AAEFF, 8:1 sur `surface`). Le fond du bouton principal au survol est `brand-hover`, identique dans les deux thèmes, pour garder le texte blanc lisible.
- **Focus** : anneau plein de 2px en `brand-strong`, décalé de 2px (5.1:1 sur `surface`). En thème sombre, `brand-strong` devient #8AAEFF et l'anneau atteint 8:1. Sur `inverse` en thème clair, il ne fait que 2.8:1 : utilisez un anneau `on-brand`.
- **Texte bleu** : sous 24px, tout texte ou libellé bleu est en `brand-strong` (clair : 5.1:1 sur `surface`, 5.3:1 sur `brand-soft`, 6.3:1 sur blanc ; sombre : 6.4:1 ou plus partout), jamais en `brand` (4.1:1 sur `surface` en clair, 3.4:1 en sombre).
- **Listes** : la puce est un tiret cadratin (—) en `ink-subtle`, et non un point.

## Logo

Le logo est le **Bloc suisse** : un carré bleu `brand` aux coins arrondis à 15 % de son côté, avec « psmc » blanc en bas à gauche et une croix fine en haut à droite.

- Le mot « psmc » reste dessiné en IBM Plex Sans Medium vectorisé : il fait partie du logo et ne suit pas la police du système.
- `psmc-bloc.svg` : la version principale, sur fond clair.
- `psmc-bloc-white.svg` : le carré blanc et le texte bleu, pour un fond bleu ou sombre.
- `psmc-lockup.svg` : le bloc suivi du nom complet, pour l'en-tête du site.
- **Zone de protection** : un quart du côté du carré tout autour.
- **Taille minimale** : 24px de côté. En dessous, on utilise le favicon (le même bloc, à 16px, texte compris).
- **À ne pas faire** : faire pivoter, déformer, changer le bleu, ajouter une ombre ou poser le bloc bleu sur un fond `brand`.

## Iconographie

Les icônes sont tracées au trait, 24px, épaisseur 1.75, avec des extrémités rondes, et dessinées avec `currentColor`. Elles sont dans `assets/Icons`. Les logos de LinkedIn et de GitHub appartiennent à ces marques : ils ne font pas partie du système, il faut prendre les fichiers officiels de chaque marque.

## Composants

Les composants de base sont exposés dans `components/bundle.js` sous `window.PSMC` et demandent React 18 : `Button`, `IconButton`, `TechTag`, `SectionLabel`, `Card` et `Icon`.

Tous les autres composants sont des habillages PSMC des composants de **React Aria Components** : React Aria fournit le comportement et l'accessibilité (clavier, focus, ARIA, positionnement des surfaces flottantes), PSMC fournit uniquement l'apparence et des props par défaut. On ne reconstruit jamais ce comportement à la main. Chaque fiche nomme les composants React Aria utilisés ; leurs aperçus sont des maquettes statiques qui servent de référence à la bibliothèque `@psmc/ui`.

- **Actions** : `Button`, `IconButton`, `Link`, `ToggleButton` (et `ToggleButtonGroup`), `Toolbar`, `Menu`.
- **Formulaires** : `TextField` (et `TextArea`), `SearchField`, `NumberField`, `Checkbox` (et `CheckboxGroup`), `RadioGroup`, `Switch`, `Slider`, `DropZone` (et `FileTrigger`), `Form`.
- **Choix** : `Select`, `ComboBox`, `Autocomplete`, `TagGroup`, `TokenField`.
- **Collections** : `ListBox`, `GridList`, `Table`, `Tree`.
- **Dates** : `DateField` (et `TimeField`), `DatePicker` (et `DateRangePicker`), `Calendar` (et `RangeCalendar`).
- **Couleur** : `ColorPicker` (`ColorArea`, `ColorSlider`, `ColorWheel`, `ColorField`), `ColorSwatchPicker` (et `ColorSwatch`).
- **Surfaces flottantes** : `Modal` (et `Dialog`), `Sheet`, `Popover`, `Tooltip`, `Toast`.
- **Navigation** : `Tabs`, `Breadcrumbs`, `Disclosure` (et `DisclosureGroup`), `NavigationTree`.
- **Statut** : `StatusBadge`, `Meter`, `ProgressBar`, `Separator`.
- **Contenu** : `Card`, `TechTag`, `SectionLabel`.

Les utilitaires React Aria sans rendu visuel (`FocusRing`, `FocusScope`, `VisuallyHidden`, `I18nProvider`, `PortalProvider`, `Virtualizer`, `Group`) s'utilisent tels quels.

### Règles communes

- **Contrôles de formulaire** : 44px de haut, fond `surface-raised`, contour 1px `line-strong`, rayon `radius-sm`, label en capitales (`label`) au-dessus, aide et erreur en `caption` en dessous. Survol : contour `ink-subtle`. Invalide : contour `danger`. Les champs facultatifs portent « (optional) » ; pas d'astérisque.
- **Surfaces flottantes** (popover, menu, liste, toast) : `surface-raised`, contour 1px `line` à la place d'une ombre, rayon `radius-md`. Modal et Sheet : rayon `radius-lg` sur un voile `scrim`, titre en `heading`.
- **Éléments de liste** : 40px, rayon `radius-sm`, survol et focus sur `brand-soft`, sélection marquée d'une coche `brand-strong` ou d'un fond `brand-soft`.
- **Statuts** : `success`, `warning` et `danger` (avec leurs fonds `*-soft`) ne servent qu'à donner un retour (erreur, alerte, réussite), jamais en décor ni pour une action. Une action destructive reste un bouton `brand` au libellé explicite.
- **Focus** : partout l'anneau `brand-strong` de 2px décalé de 2px (à l'intérieur, décalé de -2px, pour les lignes de liste et de tableau).
