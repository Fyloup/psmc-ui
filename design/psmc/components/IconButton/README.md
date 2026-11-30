# IconButton

Bouton rond à icône seule, avec les mêmes niveaux, tailles et états que `Button` : liens sociaux et contact du hero, retour en haut, actions compactes. `label` est obligatoire (nom accessible et infobulle). L'icône se passe toujours en `children`, comme élément : `<IconButton label="Email"><Icon name="at" /></IconButton>`, ou le logo officiel de LinkedIn ou GitHub (svg ou img) ; le bouton la dimensionne (16, 18 ou 20px selon la taille) et la masque aux lecteurs d'écran, qui lisent `label`.

**Niveaux.** `secondary` est le niveau par défaut (cercle transparent, contour de 1.5px et icône `brand-strong`, survol `brand-soft`), pour les rangées d'icônes. `primary` (fond `brand`, icône `on-brand`, survol `brand-hover`) pour l'action principale d'une vue, au plus une fois. `tertiary` (icône `brand-strong` seule, sans contour ; un disque `brand-soft` apparaît au survol) pour les actions discrètes dans une carte ou une barre d'outils.

**Tailles.** `sm` 36px (icône 16px, interfaces denses sur ordinateur seulement), `md` 44px par défaut (icône 18px, cible tactile), `lg` 52px (icône 20px).

**États.** Survol et focus comme `Button` (anneau `brand-strong` de 2px, décalé de 2px). *Désactivé* : primary sur fond `line` avec icône `ink-muted`, secondary avec contour `line` et icône `ink-subtle`, tertiary en icône `ink-subtle`. *Chargement* (`loading`) : un cercle qui tourne remplace l'icône, les clics sont bloqués, `aria-busy` est posé et le nom accessible devient « label, Loading ». `disabled` l'emporte sur `loading`. Toutes les couleurs viennent des tokens et suivent le thème sombre.
