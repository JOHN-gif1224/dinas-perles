import { currency } from "../../data/products.js";

// Composant "dumb" (pas d'état interne) : il reçoit un produit en props
// et se contente de l'afficher. Réutilisable si demain on affiche les
// produits ailleurs (ex. section "coup de cœur" sur la home).
export default function ProductCard({ product }) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl text-indigo">{product.name}</h3>
        <p className="text-sm text-encre/70 mt-1 leading-snug">
          {product.description}
        </p>
        <p className="font-body font-semibold text-ocre mt-3">
          {product.price.toLocaleString("fr-FR")} {currency}
        </p>
      </div>
    </article>
  );
}
