# Link

Lien dans le texte courant, en `brand-strong` souligné de 1px (décalé de 3px), dont le soulignement passe à 2px au survol. Implémenté sur `Link` de React Aria Components.

- **Usage.** Uniquement dans une phrase. Un lien isolé (« Read more », « See all ») est un `Button` `tertiary` avec `endIcon` flèche, pas un `Link`.
- **Lien externe.** Ajoutez l'icône `arrow-up-right` (16px) après le texte et `target="_blank"` ; React Aria gère `rel`.
- **États.** Survol : soulignement 2px. Focus clavier : anneau `brand-strong` 2px décalé de 2px. Désactivé (`isDisabled`) : `ink-subtle` sans soulignement.
- **Couleur.** Toujours `brand-strong` (jamais `brand` en petite taille). Pas de couleur de lien visité.
