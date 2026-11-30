# TokenField

Champ qui transforme chaque valeur saisie en jeton (destinataires, mots-clés) : contrôle `TextField` dont la hauteur grandit, jetons `TagGroup` de 30px à l'intérieur, saisie à la suite. Implémenté sur `TokenField` de React Aria Components (composant récent : vérifiez son API dans la documentation React Aria avant de l'implémenter).

- Entrée ou virgule valide un jeton ; Retour arrière dans un champ vide sélectionne le dernier jeton, puis le supprime.
- Jeton invalide (adresse mal formée) : contour `danger` et message sous le champ.
- Associez-le à une liste de suggestions comme `ComboBox` si les valeurs viennent d'une liste connue.
