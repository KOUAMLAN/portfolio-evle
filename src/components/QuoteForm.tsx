import React, { useState } from "react";
import { PERSONAL_INFO } from "../personal";

function sendMail(subject: string, lines: string[], markSent: () => void) {
  const body = encodeURIComponent(lines.join("\n"));
  window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
  markSent();
}

const fieldClass = "font-normal border border-gray-300 rounded-lg px-3 py-2";

const QuoteForm: React.FC = () => {
  const [devisSent, setDevisSent] = useState(false);
  const [auditSent, setAuditSent] = useState(false);
  const [callSent, setCallSent] = useState(false);

  return (
    <div className="mt-10 grid gap-8 max-w-xl mx-auto text-left">
      <form
        id="devis"
        className="scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          sendMail("EVLE-Création — Demande de devis", [
            "Demande : devis",
            `Nom : ${String(data.get("nom") || "")}`,
            `E-mail : ${String(data.get("email") || "")}`,
            `Activité : ${String(data.get("activite") || "")}`,
            "",
            String(data.get("message") || ""),
          ], () => setDevisSent(true));
        }}
      >
        <h3 className="text-xl font-heading font-bold text-secondary mb-2">Demander un devis</h3>
        <p className="text-sm text-gray-600 mb-6">
          Décrivez le site à créer ou à reprendre. Le message part vers {PERSONAL_INFO.email}.
        </p>
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Nom
            <input name="nom" required autoComplete="name" className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            E-mail
            <input name="email" type="email" required autoComplete="email" className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Activité
            <input name="activite" required className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Le projet
            <textarea name="message" required rows={5} className={fieldClass} />
          </label>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold">
            Envoyer le devis
          </button>
          {devisSent && <p className="text-sm text-gray-600">Votre messagerie s’ouvre avec la demande de devis.</p>}
        </div>
      </form>

      <form
        id="audit"
        className="scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          sendMail("EVLE-Création — Demande d'audit", [
            "Demande : audit",
            `Nom : ${String(data.get("nom") || "")}`,
            `E-mail : ${String(data.get("email") || "")}`,
            `Adresse du site : ${String(data.get("site") || "")}`,
            "",
            String(data.get("probleme") || ""),
          ], () => setAuditSent(true));
        }}
      >
        <h3 className="text-xl font-heading font-bold text-secondary mb-2">Demander un audit</h3>
        <p className="text-sm text-gray-600 mb-6">
          Indiquez le site à vérifier : fonctionnement, sécurité, mobile et référencement. Le message part vers {PERSONAL_INFO.email}.
        </p>
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Nom
            <input name="nom" required autoComplete="name" className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            E-mail
            <input name="email" type="email" required autoComplete="email" className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Adresse du site
            <input name="site" type="url" required placeholder="https://" className={fieldClass} />
          </label>
          <label className="grid gap-1 text-sm font-semibold text-secondary">
            Ce qu’il faut vérifier
            <textarea name="probleme" required rows={4} className={fieldClass} />
          </label>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold">
            Envoyer l’audit
          </button>
          {auditSent && <p className="text-sm text-gray-600">Votre messagerie s’ouvre avec la demande d’audit.</p>}
        </div>
      </form>

      <form
        id="appel"
        className="scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          sendMail("EVLE-Création — Demande d'appel", [
            "Demande : appel",
            `Nom : ${String(data.get("nom") || "")}`,
            `Téléphone à appeler : ${String(data.get("telephone") || "")}`,
            `Moment : ${String(data.get("moment") || "")}`,
          ], () => setCallSent(true));
        }}
      >
        <h3 className="text-xl font-heading font-bold mb-2">Appeler</h3>
        <p className="text-sm text-white/80 mb-6">
          Appelez le <a href={PERSONAL_INFO.phoneHref} className="underline font-semibold">{PERSONAL_INFO.phone}</a>.
          Ou laissez le numéro sur lequel vous voulez être rappelé.
        </p>
        <div className="grid gap-4">
          <label className="grid gap-1 text-sm font-semibold">
            Nom
            <input name="nom" required autoComplete="name" className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Numéro à appeler
            <input name="telephone" type="tel" required autoComplete="tel" className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Moment pour l’appel
            <input name="moment" required placeholder="Aujourd’hui, en fin de journée" className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
          </label>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold">
            Demander l’appel
          </button>
          {callSent && <p className="text-sm text-white/80">Votre messagerie s’ouvre avec la demande d’appel.</p>}
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
