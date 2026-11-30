import BeadDivider from "../ui/BeadDivider.jsx";

// Astuce technique : le format d'URL "google.com/maps?q=...&output=embed"
// est la version GRATUITE de l'intégration Google Maps — aucune clé API
// requise, contrairement à la "Maps Embed API" officielle. Limite : pas de
// personnalisation avancée (styles, marqueurs custom), suffisant ici.
// Remplacer la valeur de "q" par l'adresse exacte de la boutique dès
// qu'elle sera connue.
const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=Kara,Togo&output=embed";

export default function Location() {
  return (
    <section id="localisation" className="py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.25em] text-xs text-ocre mb-3">
            Nous trouver
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-indigo">
            La boutique à Kara
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-1">
            <address className="not-italic text-encre/80 leading-relaxed">
              <strong className="text-indigo block mb-1">Adresse</strong>
              Kara, Togo
              <br />
              <span className="text-sm text-encre/60">
                (adresse précise communiquée sur demande, en attendant
                l'ouverture d'un point de vente fixe)
              </span>
            </address>
          </div>

          <div className="md:col-span-2 rounded-xl overflow-hidden shadow-sm aspect-video">
            <iframe
              title="Localisation de Dina's Perles à Kara"
              src={MAPS_EMBED_SRC}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <BeadDivider />
    </section>
  );
}
