/**
 * BeadDivider — l'élément signature du site.
 *
 * Plutôt qu'un simple trait de séparation générique, ce composant dessine
 * un rang de perles (cercles alternant or / rose / ocre) comme un vrai
 * collier stylisé. Il est répété entre chaque section pour créer un fil
 * conducteur visuel qui renvoie directement au produit vendu : des perles.
 *
 * `tone` permet d'inverser les couleurs sur fond sombre (section Hero en
 * indigo) vs fond clair (le reste du site).
 */
export default function BeadDivider({ tone = "light" }) {
  const colors =
    tone === "dark"
      ? ["#D4AF6A", "#E8C4C4", "#FBF3E7"] // sur fond indigo
      : ["#C87F3B", "#D4AF6A", "#E8C4C4"]; // sur fond clair

  // Génère 21 perles avec un léger mouvement vertical en arc, comme un
  // collier posé qui pend naturellement.
  const beads = Array.from({ length: 21 }, (_, i) => {
    const x = (i / 20) * 100;
    const arc = Math.sin((i / 20) * Math.PI) * 6; // creux au centre
    const color = colors[i % colors.length];
    const radius = i % 5 === 0 ? 1.6 : 1.1; // une perle plus grosse tous les 5
    return { x, y: 10 - arc, color, radius };
  });

  return (
    <div className="w-full flex justify-center py-6" aria-hidden="true">
      <svg viewBox="0 0 100 16" className="w-64 sm:w-80">
        {beads.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.radius} fill={b.color} />
        ))}
      </svg>
    </div>
  );
}
