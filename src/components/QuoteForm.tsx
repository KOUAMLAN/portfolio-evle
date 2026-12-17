import React, { useEffect, useState } from "react";
import { PERSONAL_INFO } from "../personal";

const NEEDS = [
  "Devis",
  "Audit du site",
  "Création de site",
  "Boutique en ligne",
  "Formation",
  "Référencement",
  "Sécurité",
  "Maintenance",
  "Rappel téléphonique",
];

const QuoteForm: React.FC = () => {
  const [need, setNeed] = useState("Devis");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("besoin");
    if (asked === "audit") setNeed("Audit du site");
    if (asked === "rappel") setNeed("Rappel téléphonique");
    if (asked === "devis") setNeed("Devis");
  }, []);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      `Besoin : ${String(data.get("besoin") || "")}`,
      `Nom : ${String(data.get("nom") || "")}`,
      `E-mail : ${String(data.get("email") || "")}`,
      `Téléphone : ${String(data.get("telephone") || "")}`,
      `Activité : ${String(data.get("activite") || "")}`,
      "",
      String(data.get("message") || ""),
    ];
    const subject = encodeURIComponent(`EVLE-DEV — ${String(data.get("besoin") || "Devis")}`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form
      id="devis"
      onSubmit={onSubmit}
      className="mt-10 text-left bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm max-w-xl mx-auto"
    >
      <h3 className="text-xl font-heading font-bold text-secondary mb-2">
        Formulaire de devis
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Décrivez le site. Le message part vers {PERSONAL_INFO.email}. Pour un rappel, indiquez votre numéro.
      </p>
      <div className="grid gap-4">
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          Besoin
          <select
            name="besoin"
            value={need}
            onChange={(event) => setNeed(event.target.value)}
            className="font-normal border border-gray-300 rounded-lg px-3 py-2"
          >
            {NEEDS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          Nom
          <input name="nom" required autoComplete="name" className="font-normal border border-gray-300 rounded-lg px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          E-mail
          <input name="email" type="email" required autoComplete="email" className="font-normal border border-gray-300 rounded-lg px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          Téléphone
          <input name="telephone" type="tel" autoComplete="tel" className="font-normal border border-gray-300 rounded-lg px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          Activité
          <input name="activite" required className="font-normal border border-gray-300 rounded-lg px-3 py-2" />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-secondary">
          Message
          <textarea name="message" required rows={5} className="font-normal border border-gray-300 rounded-lg px-3 py-2" />
        </label>
        <button type="submit" className="px-5 py-3 rounded-full bg-primary text-white font-semibold">
          Envoyer la demande
        </button>
        {sent && (
          <p className="text-sm text-gray-600">
            Votre logiciel de messagerie va s’ouvrir avec le message prêt à envoyer.
          </p>
        )}
      </div>
    </form>
  );
};

export default QuoteForm;
