/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Palette dédiée à la boutique : indigo (teinture wax/bogolan) comme
      // couleur d'ancrage, ocre pour la chaleur artisanale, or pour le bijou.
      colors: {
        indigo: {
          DEFAULT: "#2B2255",
          light: "#3E3272",
        },
        ocre: {
          DEFAULT: "#C87F3B",
          light: "#DDA05E",
        },
        or: "#D4AF6A",
        rose: "#E8C4C4",
        creme: "#FBF3E7",
        encre: "#2A1F1A",
      },
      // Trois familles = trois rôles (titres / signature-script / texte courant).
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        script: ['"Playball"', "cursive"],
        body: ['"Jost"', "sans-serif"],
      },
      // Motif de fond léger inspiré des textiles wax, utilisé en filigrane
      // uniquement (opacité faible) pour ne pas nuire à la lisibilité.
      backgroundImage: {
        "dot-grid":
          "radial-gradient(currentColor 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
