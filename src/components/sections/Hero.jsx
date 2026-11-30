import BeadDivider from "../ui/BeadDivider.jsx";

// Le Hero est la "thèse" de la page (cf. principe de design) : il doit
// immédiatement montrer de quoi parle le site. Fond indigo profond +
// grand titre script pour un rendu chaleureux et féminin dès l'ouverture.
export default function Hero() {
  return (
    <section
      id="accueil"
      className="bg-indigo text-creme px-5 sm:px-8 pt-20 pb-14 text-center"
    >
      <p className="uppercase tracking-[0.3em] text-xs text-or mb-4">
        Bijoux en perles faits main — Kara, Togo
      </p>

      <h1 className="font-script text-5xl sm:text-6xl md:text-7xl leading-tight">
        Dina's Perles
      </h1>

      <p className="font-display italic text-xl sm:text-2xl mt-5 max-w-xl mx-auto text-creme/90">
        Chaque perle raconte une histoire — laissez la vôtre commencer.
      </p>

      <a
        href="#collection"
        className="inline-block mt-8 bg-or text-indigo font-body font-medium text-sm uppercase tracking-wide px-8 py-3 rounded-full hover:bg-creme transition-colors"
      >
        Découvrir la collection
      </a>

      <BeadDivider tone="dark" />
    </section>
  );
}
