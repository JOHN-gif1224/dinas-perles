import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

// Liens vers les sections de la page unique (ancre #id).
// Centralisé ici pour que le menu mobile et le menu desktop restent
// synchronisés automatiquement.
const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#a-propos", label: "À propos" },
  { href: "#collection", label: "Collection" },
  { href: "#localisation", label: "Localisation" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  // État local : le menu mobile est fermé par défaut (mobile-first).
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-creme/90 backdrop-blur-sm border-b border-ocre/20">
      <nav
        className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16"
        aria-label="Navigation principale"
      >
        <a
          href="#accueil"
          className="font-script text-2xl text-indigo leading-none"
        >
          Dina's Perles
        </a>

        {/* Menu desktop : caché sous md, affiché à partir de md (tablette/desktop) */}
        <ul className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide uppercase text-encre">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-ocre transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Bouton hamburger : visible uniquement en dessous de md */}
        <button
          type="button"
          className="md:hidden text-indigo text-2xl p-2"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Panneau du menu mobile : rendu conditionnel selon isOpen */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-1 px-5 pb-5 font-body text-encre bg-creme border-t border-ocre/20">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 border-b border-ocre/10 uppercase text-sm tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
