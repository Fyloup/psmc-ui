# RadioGroup

Choix unique parmi des options toutes visibles : cercles de 20px au contour `line-strong` ; l'option choisie a un contour `brand` et un point `brand` de 10px. Implémenté sur `RadioGroup` et `Radio` de React Aria Components (flèches pour changer d'option).

- Label de groupe en capitales, options empilées (écart `space-1`) ou en ligne (`orientation="horizontal"`, écart `space-6`).
- Une option par défaut quand c'est possible ; sinon `isRequired` et un message d'erreur.
- Au-delà de 6 options, utilisez `Select`.
- États : comme `Checkbox` (survol `ink-subtle`, focus anneau `brand-strong`, invalide `danger`, désactivé `line`).
