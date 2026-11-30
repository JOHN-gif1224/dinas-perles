// Placeholder photo : à remplacer par une vraie photo de la créatrice
// dans src/assets/ (ex. import photo from "../../assets/dina.jpg").
const PLACEHOLDER_PHOTO = "https://picsum.photos/seed/dina-portrait/500/600";

export default function About() {
  return (
    <section
      id="a-propos"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 grid md:grid-cols-2 gap-10 items-center"
    >
      {/* Sur mobile l'image passe avant le texte (ordre naturel de lecture) */}
      <img
        src={PLACEHOLDER_PHOTO}
        alt="Portrait de Dina, créatrice de bijoux en perles"
        className="w-full max-w-sm mx-auto md:mx-0 rounded-2xl shadow-lg object-cover aspect-[4/5]"
        loading="lazy"
      />

      <div>
        <p className="uppercase tracking-[0.25em] text-xs text-ocre mb-3">
          La créatrice
        </p>
        <h2 className="font-display text-3xl sm:text-4xl text-indigo mb-4">
          Rencontrez Dina
        </h2>
        <p className="text-encre/80 leading-relaxed mb-4">
          Passionnée par le perlage depuis l'adolescence, Dina puise son
          inspiration dans les couleurs et les motifs du Togo. Chaque
          création part d'un même geste : choisir, une à une, les perles qui
          composeront un bijou unique.
        </p>
        <p className="text-encre/80 leading-relaxed">
          Sa philosophie tient en une phrase : un bijou fait main porte une
          intention, pas seulement une esthétique. C'est cette intention
          qu'elle met dans chaque collier, bracelet ou boucle d'oreille
          confectionné à Kara.
        </p>
      </div>
    </section>
  );
}
