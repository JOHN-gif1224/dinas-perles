// Catalogue statique : pas de backend nécessaire pour l'instant.
// Pour ajouter/modifier une création, il suffit d'éditer ce tableau.
// `image` utilise des placeholders (picsum.photos avec seed fixe pour que
// chaque produit garde toujours la même image de démo) — à remplacer par
// de vraies photos dans src/assets/ avant mise en production.

export const products = [
  {
    id: 1,
    name: "Collier Adjoa",
    description: "Perles de verre ambrées et fermoir doré.",
    price: 8500,
    image: "https://picsum.photos/seed/adjoa/600/600",
  },
  {
    id: 2,
    name: "Bracelet Ayélé",
    description: "Trois rangs de perles rocaille multicolores.",
    price: 4500,
    image: "https://picsum.photos/seed/ayele/600/600",
  },
  {
    id: 3,
    name: "Boucles Akosua",
    description: "Perles en bois et accents dorés, légères au quotidien.",
    price: 3500,
    image: "https://picsum.photos/seed/akosua/600/600",
  },
  {
    id: 4,
    name: "Collier Kokou",
    description: "Perles en terre cuite peintes à la main.",
    price: 9000,
    image: "https://picsum.photos/seed/kokou/600/600",
  },
  {
    id: 5,
    name: "Bracelet Mawuli",
    description: "Perles nacrées sur élastique, taille ajustable.",
    price: 4000,
    image: "https://picsum.photos/seed/mawuli/600/600",
  },
  {
    id: 6,
    name: "Parure Afi",
    description: "Collier + boucles assortis, perles couleur ocre.",
    price: 12500,
    image: "https://picsum.photos/seed/afi/600/600",
  },
  {
    id: 7,
    name: "Bracelet Yawa",
    description: "Perles en cristal facettées, effet scintillant.",
    price: 5000,
    image: "https://picsum.photos/seed/yawa/600/600",
  },
  {
    id: 8,
    name: "Collier Selom",
    description: "Long sautoir en perles de bois et pompon.",
    price: 7000,
    image: "https://picsum.photos/seed/selom/600/600",
  },
  {
    id: 9,
    name: "Boucles Enam",
    description: "Créoles fines ornées de perles roses.",
    price: 3000,
    image: "https://picsum.photos/seed/enam/600/600",
  },
];

// Devise locale (FCFA / XOF) — cohérent avec l'ancrage à Kara, Togo.
export const currency = "FCFA";
