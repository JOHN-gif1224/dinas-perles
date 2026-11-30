# Dina's Perles — Site vitrine

Site vitrine React + Tailwind CSS pour une boutique de bijoux en perles
faites main (Kara, Togo).

## Démarrage

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:5173`.

Pour générer la version de production :

```bash
npm run build
npm run preview
```

## Structure du projet

```
src/
├── main.jsx              # point d'entrée React
├── App.jsx                # assemble Header + Home + Footer
├── index.css               # directives Tailwind + réglages d'accessibilité
├── data/
│   └── products.js         # catalogue statique (9 créations)
├── components/
│   ├── layout/
│   │   ├── Header.jsx       # nav sticky + menu mobile (hamburger)
│   │   └── Footer.jsx       # liens sociaux + mentions légales
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Location.jsx     # carte Google Maps embed (gratuite, sans clé API)
│   │   └── Contact.jsx      # formulaire -> lien mailto:
│   └── ui/
│       └── BeadDivider.jsx  # élément signature (liseré de perles SVG)
└── pages/
    └── Home.jsx             # assemble les sections dans l'ordre
```

## Points à personnaliser avant mise en production

1. **Photos réelles** : remplacer les URLs `picsum.photos` dans
   `src/data/products.js` et `src/components/sections/About.jsx` par de
   vraies images placées dans `src/assets/`.
2. **Adresse exacte** : mettre à jour `MAPS_EMBED_SRC` dans
   `Location.jsx` (actuellement centré sur "Kara, Togo" au sens large).
3. **Email de contact** : remplacer `SHOP_EMAIL` dans `Contact.jsx`.
4. **Réseaux sociaux** : remplacer les `href: "#"` dans `Footer.jsx`
   (`SOCIAL_LINKS`) par les vraies URLs Instagram/Facebook/TikTok, et le
   numéro WhatsApp par le vrai numéro.
5. **Prix et créations** : éditer directement le tableau `products` dans
   `src/data/products.js`.

## Décisions d'architecture

- **Pas de react-router** : une seule page avec des ancres suffit pour un
  site vitrine à 5 sections. À réintroduire si une page dédiée par produit
  devient nécessaire.
- **Carte via URL `?output=embed`** plutôt que la Maps Embed API
  officielle : évite d'avoir à créer/gérer une clé API Google Cloud pour
  un simple site vitrine.
- **Contact via `mailto:`** plutôt qu'un backend Express : aucun serveur
  à héberger/maintenir pour l'instant. Le formulaire pourra être branché
  sur une vraie route Express (`POST /api/contact` + Nodemailer) plus
  tard sans changer la structure des composants.
- **Catalogue en fichier JS statique** : simple à éditer sans base de
  données, prêt à être remplacé par un appel API si le catalogue devient
  dynamique.
