import { products } from "../../data/products.js";
import ProductCard from "./ProductCard.jsx";

export default function Gallery() {
  return (
    <section id="collection" className="bg-rose/10 py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.25em] text-xs text-ocre mb-3">
            Le catalogue
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-indigo">
            Nos créations
          </h2>
          <p className="text-encre/70 mt-2">
            Prix indicatifs — personnalisation possible sur demande.
          </p>
        </div>

        {/* Grille mobile-first : 1 colonne sur mobile, 2 sur tablette,
            3 sur desktop. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
