# ColorPicker

Sélecteur de couleur complet : zone 2D saturation / luminosité, curseurs de teinte et d'opacité, champ hexadécimal et nuancier. Implémenté sur `ColorPicker`, `ColorArea`, `ColorSlider`, `ColorWheel`, `ColorField`, `ColorThumb` et `SliderTrack` de React Aria Components.

- **Déclencheur** : `Button` `secondary` avec une pastille `ColorSwatch` de 20px et la valeur hexadécimale en `mono` ; ouvre un popover `radius-md`, padding `space-6`.
- **ColorArea** : 240×160px, rayon `radius-sm`. **ColorSlider** : piste pilule de 24px (dégradé de teinte, damier sous l'opacité). **ColorWheel** : anneau de 192px, alternative à la zone pour la teinte.
- **Poignée** (`ColorThumb`) : cercle de 20px cerclé de 2px blanc et d'un liseré sombre semi-transparent, lisible sur toute couleur ; au focus, 28px avec l'anneau `brand-strong`.
- **ColorField** : `TextField` en `mono`, avec la pastille en préfixe.
- Les couleurs affichées sont des contenus, pas des tokens : c'est la seule exception aux valeurs en dur.
