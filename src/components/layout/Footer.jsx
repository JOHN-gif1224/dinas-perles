import { FaInstagram, FaFacebook, FaWhatsapp, FaTiktok } from "react-icons/fa";

// Centralisé ici : les mêmes liens sociaux servent dans Contact.jsx.
// Remplacer les "#" par les vraies URLs des comptes de la boutique.
export const SOCIAL_LINKS = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/22890000000" },
  { icon: FaTiktok, label: "TikTok", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-indigo text-creme">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col items-center gap-6 text-center">
        <p className="font-script text-2xl">Dina's Perles</p>

        <ul className="flex items-center gap-5">
          {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-creme/80 hover:text-or transition-colors text-xl"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-creme/60 max-w-md leading-relaxed">
          Dina's Perles — Kara, Togo. Site vitrine, hors vente en ligne. Les
          prix affichés sont indicatifs et peuvent varier selon les
          personnalisations demandées.
        </p>

        <p className="text-xs text-creme/50">
          © {year} Dina's Perles. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
