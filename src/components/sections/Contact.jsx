import { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import { SOCIAL_LINKS } from "../layout/Footer.jsx";

const SHOP_EMAIL = "contact@dinasperles.tg"; // à remplacer par la vraie adresse

export default function Contact() {
  // Champs contrôlés : on garde le formulaire simple (pas de librairie de
  // validation) puisqu'il n'y a aucun backend à ce stade — le clic sur
  // "Envoyer" ouvre juste le client mail de l'utilisateur pré-rempli.
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Construit un lien mailto: avec sujet + corps encodés en URL.
  // encodeURIComponent est indispensable : les retours à la ligne, accents
  // et caractères spéciaux doivent être échappés pour être valides dans une URL.
  const mailtoHref = `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(
    `Message de ${form.name || "un visiteur"} — Dina's Perles`
  )}&body=${encodeURIComponent(
    `${form.message}\n\n---\nRépondre à : ${form.email}`
  )}`;

  return (
    <section id="contact" className="bg-indigo text-creme py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.25em] text-xs text-or mb-3">
            Restons en contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">
            Une question, une commande ?
          </h2>
        </div>

        <form
          className="grid gap-4 bg-creme/5 border border-creme/15 rounded-2xl p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()} // le vrai envoi se fait via le lien mailto ci-dessous
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm">
              Nom
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-lg bg-creme text-encre px-3 py-2 text-sm"
              />
            </label>
            <label className="text-sm">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="mt-1 w-full rounded-lg bg-creme text-encre px-3 py-2 text-sm"
              />
            </label>
          </div>

          <label className="text-sm">
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              className="mt-1 w-full rounded-lg bg-creme text-encre px-3 py-2 text-sm"
            />
          </label>

          {/* Lien mailto plutôt que bouton submit classique : aucun serveur
              n'est nécessaire, le message part depuis le client mail local
              de la personne (Gmail app, Outlook, etc.). */}
          <a
            href={mailtoHref}
            className="justify-self-start inline-flex items-center gap-2 bg-or text-indigo font-medium text-sm uppercase tracking-wide px-6 py-3 rounded-full hover:bg-creme transition-colors"
          >
            <FaEnvelope /> Envoyer le message
          </a>
        </form>

        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm text-creme/70">Ou contactez-nous directement :</p>
          <ul className="flex items-center gap-6">
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-2xl text-creme/80 hover:text-or transition-colors"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
