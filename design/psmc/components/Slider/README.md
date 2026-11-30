# Slider

Curseur pour choisir une valeur ou une plage sur une échelle : rail de 4px `line`, partie remplie `brand`, poignée ronde de 20px `surface-raised` cerclée de 2px `brand`. Implémenté sur `Slider`, `SliderTrack`, `SliderThumb` et `SliderOutput` de React Aria Components.

- Label en capitales à gauche, valeur formatée à droite (`body-sm`, chiffres tabulaires) via `SliderOutput` et `formatOptions`.
- **Plage** : deux poignées (`defaultValue={[min, max]}`), la partie remplie est entre les deux.
- **États.** Survol : contour de la poignée à 3px. Focus : anneau `brand-strong` 2px décalé de 2px. Désactivé : remplissage et poignée `line-strong`.
- Quand la valeur exacte compte, préférez `NumberField` ou associez les deux.
