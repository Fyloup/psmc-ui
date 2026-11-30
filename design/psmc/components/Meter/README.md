# Meter

Jauge d'une quantité dans une plage connue (stockage, quota, score) : piste de 8px `line`, remplissage `brand`, label en capitales et valeur formatée à droite. Implémentée sur `Meter` de React Aria Components.

- Seuils : `success` quand une valeur haute est bonne, `warning` à l'approche d'une limite, `danger` au-delà (la valeur passe aussi en `danger`). Choisissez les seuils côté produit ; par défaut, `brand`.
- Ne pas confondre avec `ProgressBar` (avancement d'une tâche dans le temps).
- La couleur ne porte jamais seule l'information : la valeur est toujours écrite.
