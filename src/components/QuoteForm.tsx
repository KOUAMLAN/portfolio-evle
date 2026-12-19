import React, { useState } from "react";
import { PERSONAL_INFO } from "../personal";

function sendMail(subject: string, lines: string[], markSent: () => void) {
  const body = encodeURIComponent(lines.join("\n"));
  window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
  markSent();
}

const fieldClass = "font-normal border border-gray-300 rounded-lg px-3 py-2";

type FieldErrors = Record<string, string>;

function requiredMessage(value: string, label: string) {
  return value.trim() ? "" : `${label} est obligatoire.`;
}

const QuoteForm: React.FC = () => {
  const [devisSent, setDevisSent] = useState(false);
  const [auditSent, setAuditSent] = useState(false);
  const [callSent, setCallSent] = useState(false);
  const [devisErrors, setDevisErrors] = useState<FieldErrors>({});
  const [auditErrors, setAuditErrors] = useState<FieldErrors>({});
  const [callErrors, setCallErrors] = useState<FieldErrors>({});

  return (
    <div className="mt-10 grid gap-8 max-w-xl mx-auto text-left">
      <form
        id="devis"
        noValidate
        className="scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            email: requiredMessage(String(data.get("email") || ""), "L’e-mail"),
            activite: requiredMessage(String(data.get("activite") || ""), "L’activité"),
            message: requiredMessage(String(data.get("message") || ""), "Le projet"),
          };
          if (errors.email === "" && !String(data.get("email") || "").includes("@")) {
            errors.email = "Indiquez une adresse e-mail valide.";
          }
          setDevisErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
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
        <p className="text-sm text-gray-700 mb-6">
          Décrivez le site à créer ou à reprendre. Le message part vers {PERSONAL_INFO.email}.
        </p>
        <div className="grid gap-4">
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-nom">Nom</label>
            <input id="devis-nom" name="nom" required autoComplete="name" aria-invalid={Boolean(devisErrors.nom)} aria-describedby={devisErrors.nom ? "devis-nom-erreur" : undefined} className={fieldClass} />
            {devisErrors.nom && <p id="devis-nom-erreur" className="font-normal text-red-700">{devisErrors.nom}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-email">E-mail</label>
            <input id="devis-email" name="email" type="email" required autoComplete="email" aria-invalid={Boolean(devisErrors.email)} aria-describedby={devisErrors.email ? "devis-email-erreur" : undefined} className={fieldClass} />
            {devisErrors.email && <p id="devis-email-erreur" className="font-normal text-red-700">{devisErrors.email}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-activite">Activité</label>
            <input id="devis-activite" name="activite" required autoComplete="organization" aria-invalid={Boolean(devisErrors.activite)} aria-describedby={devisErrors.activite ? "devis-activite-erreur" : undefined} className={fieldClass} />
            {devisErrors.activite && <p id="devis-activite-erreur" className="font-normal text-red-700">{devisErrors.activite}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-message">Le projet</label>
            <textarea id="devis-message" name="message" required rows={5} aria-invalid={Boolean(devisErrors.message)} aria-describedby={devisErrors.message ? "devis-message-erreur" : undefined} className={fieldClass} />
            {devisErrors.message && <p id="devis-message-erreur" className="font-normal text-red-700">{devisErrors.message}</p>}
          </div>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold">
            Envoyer le devis
          </button>
          {devisSent && <p className="text-sm text-gray-700" role="status">Votre messagerie s’ouvre avec la demande de devis.</p>}
        </div>
      </form>

      <form
        id="audit"
        noValidate
        className="scroll-mt-28 bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            email: requiredMessage(String(data.get("email") || ""), "L’e-mail"),
            site: requiredMessage(String(data.get("site") || ""), "L’adresse du site"),
            probleme: requiredMessage(String(data.get("probleme") || ""), "Ce qu’il faut vérifier"),
          };
          if (errors.email === "" && !String(data.get("email") || "").includes("@")) {
            errors.email = "Indiquez une adresse e-mail valide.";
          }
          setAuditErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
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
        <p className="text-sm text-gray-700 mb-6">
          Indiquez le site à vérifier : fonctionnement, sécurité, mobile et référencement. Le message part vers {PERSONAL_INFO.email}.
        </p>
        <div className="grid gap-4">
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="audit-nom">Nom</label>
            <input id="audit-nom" name="nom" required autoComplete="name" aria-invalid={Boolean(auditErrors.nom)} aria-describedby={auditErrors.nom ? "audit-nom-erreur" : undefined} className={fieldClass} />
            {auditErrors.nom && <p id="audit-nom-erreur" className="font-normal text-red-700">{auditErrors.nom}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="audit-email">E-mail</label>
            <input id="audit-email" name="email" type="email" required autoComplete="email" aria-invalid={Boolean(auditErrors.email)} aria-describedby={auditErrors.email ? "audit-email-erreur" : undefined} className={fieldClass} />
            {auditErrors.email && <p id="audit-email-erreur" className="font-normal text-red-700">{auditErrors.email}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="audit-site">Adresse du site</label>
            <input id="audit-site" name="site" type="url" required placeholder="https://" autoComplete="url" aria-invalid={Boolean(auditErrors.site)} aria-describedby={auditErrors.site ? "audit-site-erreur" : undefined} className={fieldClass} />
            {auditErrors.site && <p id="audit-site-erreur" className="font-normal text-red-700">{auditErrors.site}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="audit-probleme">Ce qu’il faut vérifier</label>
            <textarea id="audit-probleme" name="probleme" required rows={4} aria-invalid={Boolean(auditErrors.probleme)} aria-describedby={auditErrors.probleme ? "audit-probleme-erreur" : undefined} className={fieldClass} />
            {auditErrors.probleme && <p id="audit-probleme-erreur" className="font-normal text-red-700">{auditErrors.probleme}</p>}
          </div>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold">
            Envoyer l’audit
          </button>
          {auditSent && <p className="text-sm text-gray-700" role="status">Votre messagerie s’ouvre avec la demande d’audit.</p>}
        </div>
      </form>

      <form
        id="appel"
        noValidate
        className="scroll-mt-28 bg-[#1A1A1A] text-white rounded-2xl p-5 sm:p-8 shadow-sm"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            telephone: requiredMessage(String(data.get("telephone") || ""), "Le numéro à appeler"),
            moment: requiredMessage(String(data.get("moment") || ""), "Le moment pour l’appel"),
          };
          setCallErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
          sendMail("EVLE-Création — Demande d'appel", [
            "Demande : appel",
            `Nom : ${String(data.get("nom") || "")}`,
            `Téléphone à appeler : ${String(data.get("telephone") || "")}`,
            `Moment : ${String(data.get("moment") || "")}`,
          ], () => setCallSent(true));
        }}
      >
        <h3 className="text-xl font-heading font-bold mb-2">Appeler</h3>
        <p className="text-sm text-white mb-6">
          Appelez le <a href={PERSONAL_INFO.phoneHref} className="underline font-semibold">{PERSONAL_INFO.phone}</a>.
          Ou laissez le numéro sur lequel vous voulez être rappelé.
        </p>
        <div className="grid gap-4">
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-nom">Nom</label>
            <input id="appel-nom" name="nom" required autoComplete="name" aria-invalid={Boolean(callErrors.nom)} aria-describedby={callErrors.nom ? "appel-nom-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
            {callErrors.nom && <p id="appel-nom-erreur" className="font-normal text-red-200">{callErrors.nom}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-telephone">Numéro à appeler</label>
            <input id="appel-telephone" name="telephone" type="tel" required autoComplete="tel" aria-invalid={Boolean(callErrors.telephone)} aria-describedby={callErrors.telephone ? "appel-telephone-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
            {callErrors.telephone && <p id="appel-telephone-erreur" className="font-normal text-red-200">{callErrors.telephone}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-moment">Moment pour l’appel</label>
            <input id="appel-moment" name="moment" required placeholder="Aujourd’hui, en fin de journée" aria-invalid={Boolean(callErrors.moment)} aria-describedby={callErrors.moment ? "appel-moment-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2" />
            {callErrors.moment && <p id="appel-moment-erreur" className="font-normal text-red-200">{callErrors.moment}</p>}
          </div>
          <button type="submit" className="btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold">
            Demander l’appel
          </button>
          {callSent && <p className="text-sm text-white" role="status">Votre messagerie s’ouvre avec la demande d’appel.</p>}
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
