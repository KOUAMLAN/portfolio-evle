import React, { useEffect, useState } from "react";
import { PERSONAL_INFO } from "../personal";
import { goToConfirmation, rememberSuccessfulSend } from "../messageSent";

const FORM_ENDPOINT = `https://gforms.org/ajax/${PERSONAL_INFO.formInbox}`;
const SEND_FAILED =
  "Le message n’a pas pu partir. Réessayez, ou appelez le " + PERSONAL_INFO.phone + ".";

async function sendMail(subject: string, fields: Record<string, string>) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);
  let response: Response;
  try {
    response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: subject,
        _url: window.location.href,
        email: fields.email || fields.Email || fields._replyto || "",
        ...fields,
      }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error(SEND_FAILED);
    }
    throw new Error(SEND_FAILED);
  } finally {
    window.clearTimeout(timeoutId);
  }
  let data: { success?: boolean | string; activation?: boolean; message?: string } = {};
  try {
    data = (await response.json()) as { success?: boolean | string; activation?: boolean; message?: string };
  } catch {
    throw new Error(SEND_FAILED);
  }
  const accepted = data.success === true || data.success === "true" || data.activation === true;
  if (!accepted) {
    if (response.status === 429) {
      throw new Error("Trop de demandes ont été envoyées. Réessayez dans quelques minutes, ou appelez le " + PERSONAL_INFO.phone + ".");
    }
    throw new Error(SEND_FAILED);
  }
}

const fieldClass = "font-normal border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base";

type FieldErrors = Record<string, string>;

function requiredMessage(value: string, label: string) {
  return value.trim() ? "" : `${label} est obligatoire.`;
}

function emailMessage(value: string) {
  if (!value.trim()) return "L’e-mail est obligatoire.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Indiquez une adresse e-mail valide.";
  return "";
}

function optionalPhoneMessage(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const digits = trimmed.replace(/\D/g, "");
  if (!/^[+\d\s().-]+$/.test(trimmed) || digits.length < 8 || digits.length > 15) {
    return "Indiquez un numéro de téléphone valide, ou laissez le champ vide.";
  }
  return "";
}

function Honeypot({ id }: { id: string }) {
  return (
    <div className="quote-honeypot" aria-hidden="true">
      <label htmlFor={id}>Ne pas remplir</label>
      <input id={id} name="_honey" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

const QuoteForm: React.FC<{ compact?: boolean; showDevis?: boolean; showDiagnostic?: boolean; showCallback?: boolean }> = ({
  compact = false,
  showDevis = true,
  showDiagnostic = true,
  showCallback = true,
}) => {
  const [devisErrors, setDevisErrors] = useState<FieldErrors>({});
  const [auditErrors, setAuditErrors] = useState<FieldErrors>({});
  const [callErrors, setCallErrors] = useState<FieldErrors>({});
  const [devisSendError, setDevisSendError] = useState("");
  const [auditSendError, setAuditSendError] = useState("");
  const [callSendError, setCallSendError] = useState("");
  const [devisSending, setDevisSending] = useState(false);
  const [auditSending, setAuditSending] = useState(false);
  const [callSending, setCallSending] = useState(false);

  useEffect(() => {
    const resetFilledForms = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      document.querySelectorAll<HTMLFormElement>("form.quote-form").forEach((form) => form.reset());
    };
    window.addEventListener("pageshow", resetFilledForms);
    return () => window.removeEventListener("pageshow", resetFilledForms);
  }, []);

  return (
    <div className="mt-10 grid gap-8 w-full max-w-xl mx-auto text-left">
      {showDevis ? (
      <form
        id="devis"
        noValidate
        className="quote-form site-card scroll-mt-28"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const email = String(data.get("email") || "").trim();
          const telephone = String(data.get("telephone") || "").trim();
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            email: emailMessage(email),
            telephone: optionalPhoneMessage(telephone),
            activite: requiredMessage(String(data.get("activite") || ""), "L’activité"),
            message: requiredMessage(String(data.get("message") || ""), "Le projet"),
          };
          setDevisErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
          setDevisSendError("");
          setDevisSending(true);
          try {
            await sendMail("EVLE-Création — Demande de devis", {
              Demande: "devis",
              Nom: String(data.get("nom") || ""),
              Email: email,
              Téléphone: telephone || "Non indiqué",
              Activité: String(data.get("activite") || ""),
              Projet: String(data.get("message") || ""),
              email,
              _replyto: email,
              _honey: String(data.get("_honey") || ""),
            });
            form.reset();
            rememberSuccessfulSend({ email, phone: telephone || undefined, kind: "devis" });
            goToConfirmation();
          } catch (error) {
            setDevisSendError(error instanceof Error ? error.message : "Le message n’a pas pu partir.");
            setDevisSending(false);
          }
        }}
      >
        <h3 className="text-xl font-heading font-bold text-secondary mb-2">
          {compact ? "Demander un devis" : "Demander un devis"}
        </h3>
        <p className="text-sm text-gray-700 mb-3">
          Le message est envoyé à EVLE-Création.
        </p>
        <div className="grid gap-3">
          <Honeypot id="devis-gotcha" />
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
            <label htmlFor="devis-telephone">Téléphone (facultatif)</label>
            <input id="devis-telephone" name="telephone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(devisErrors.telephone)} aria-describedby={devisErrors.telephone ? "devis-telephone-erreur" : undefined} className={fieldClass} />
            {devisErrors.telephone && <p id="devis-telephone-erreur" className="font-normal text-red-700">{devisErrors.telephone}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-activite">Activité</label>
            <input id="devis-activite" name="activite" required autoComplete="organization" aria-invalid={Boolean(devisErrors.activite)} aria-describedby={devisErrors.activite ? "devis-activite-erreur" : undefined} className={fieldClass} />
            {devisErrors.activite && <p id="devis-activite-erreur" className="font-normal text-red-700">{devisErrors.activite}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold text-secondary">
            <label htmlFor="devis-message">Le projet</label>
            <textarea id="devis-message" name="message" required rows={3} aria-invalid={Boolean(devisErrors.message)} aria-describedby={devisErrors.message ? "devis-message-erreur" : undefined} className={fieldClass} />
            {devisErrors.message && <p id="devis-message-erreur" className="font-normal text-red-700">{devisErrors.message}</p>}
          </div>
          <button type="submit" disabled={devisSending} className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70">
            {devisSending ? "Envoi en cours…" : "Envoyer ma demande de devis"}
          </button>
          {devisSendError && <p className="text-sm text-red-700" role="alert">{devisSendError}</p>}
        </div>
      </form>
      ) : null}

      {showDiagnostic ? (
      <form
        id={showDevis ? "audit" : "devis"}
        noValidate
        className="quote-form site-card scroll-mt-28"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const email = String(data.get("email") || "").trim();
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            email: emailMessage(email),
            site: requiredMessage(String(data.get("site") || ""), "L’adresse du site"),
            probleme: requiredMessage(String(data.get("probleme") || ""), "Ce qu’il faut vérifier"),
          };
          setAuditErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
          setAuditSendError("");
          setAuditSending(true);
          try {
            await sendMail("EVLE-Création — Demande de diagnostic ciblé", {
              Demande: "diagnostic ciblé",
              Nom: String(data.get("nom") || ""),
              Email: email,
              Site: String(data.get("site") || ""),
              Problème: String(data.get("probleme") || ""),
              email,
              _replyto: email,
              _honey: String(data.get("_honey") || ""),
            });
            form.reset();
            rememberSuccessfulSend({ email, kind: "diagnostic" });
            goToConfirmation();
          } catch (error) {
            setAuditSendError(error instanceof Error ? error.message : "Le message n’a pas pu partir.");
            setAuditSending(false);
          }
        }}
      >
        <h3 className="text-xl font-heading font-bold text-secondary mb-2">
          {compact ? "Votre demande" : "Demander un diagnostic ciblé — 150 € TTC"}
        </h3>
        <p className="text-sm text-gray-700 mb-6">
          {compact
            ? "Le message est envoyé à EVLE-Création."
            : "Le diagnostic ciblé à 150 € TTC sert à voir pourquoi le site n’attire pas d’appels. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections et un échange pour présenter les conclusions. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Indiquez le site ci-dessous. Le message est envoyé à EVLE-Création."}
        </p>
        <div className="grid gap-4">
          <Honeypot id="audit-gotcha" />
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
          <button type="submit" disabled={auditSending} className="btn-anim px-5 py-3 rounded-full bg-primary text-white font-semibold disabled:opacity-70">
            {auditSending ? "Envoi en cours…" : "Envoyer le diagnostic"}
          </button>
          {auditSendError && <p className="text-sm text-red-700" role="alert">{auditSendError}</p>}
        </div>
      </form>
      ) : null}

      {compact || !showCallback ? null : (
      <form
        id="appel"
        noValidate
        className="quote-form site-card scroll-mt-28 bg-[#1A1A1A] text-white"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const telephone = String(data.get("telephone") || "").trim();
          const errors: FieldErrors = {
            nom: requiredMessage(String(data.get("nom") || ""), "Le nom"),
            telephone: requiredMessage(telephone, "Le numéro à appeler"),
            moment: requiredMessage(String(data.get("moment") || ""), "Le moment pour l’appel"),
          };
          setCallErrors(errors);
          if (Object.values(errors).some(Boolean)) return;
          setCallSendError("");
          setCallSending(true);
          try {
            await sendMail("EVLE-Création — Demande d'appel", {
              Demande: "appel",
              Nom: String(data.get("nom") || ""),
              Téléphone: telephone,
              Moment: String(data.get("moment") || ""),
              _honey: String(data.get("_honey") || ""),
            });
            form.reset();
            rememberSuccessfulSend({ phone: telephone, kind: "appel" });
            goToConfirmation();
          } catch (error) {
            setCallSendError(error instanceof Error ? error.message : "Le message n’a pas pu partir.");
            setCallSending(false);
          }
        }}
      >
        <h3 className="text-xl font-heading font-bold mb-2">Appeler</h3>
        <p className="text-sm text-white mb-6">
          <a href={PERSONAL_INFO.phoneHref} className="underline font-semibold">Appelez</a>.
          Ou laissez le numéro sur lequel vous voulez être rappelé.
        </p>
        <div className="grid gap-4">
          <Honeypot id="appel-gotcha" />
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-nom">Nom</label>
            <input id="appel-nom" name="nom" required autoComplete="name" aria-invalid={Boolean(callErrors.nom)} aria-describedby={callErrors.nom ? "appel-nom-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base" />
            {callErrors.nom && <p id="appel-nom-erreur" className="font-normal text-red-200">{callErrors.nom}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-telephone">Numéro à appeler</label>
            <input id="appel-telephone" name="telephone" type="tel" required autoComplete="tel" aria-invalid={Boolean(callErrors.telephone)} aria-describedby={callErrors.telephone ? "appel-telephone-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base" />
            {callErrors.telephone && <p id="appel-telephone-erreur" className="font-normal text-red-200">{callErrors.telephone}</p>}
          </div>
          <div className="grid gap-1 text-sm font-semibold">
            <label htmlFor="appel-moment">Moment pour l’appel</label>
            <input id="appel-moment" name="moment" required placeholder="Aujourd’hui, en fin de journée" aria-invalid={Boolean(callErrors.moment)} aria-describedby={callErrors.moment ? "appel-moment-erreur" : undefined} className="font-normal text-secondary border border-gray-300 rounded-lg px-3 py-2 w-full max-w-full box-border text-base" />
            {callErrors.moment && <p id="appel-moment-erreur" className="font-normal text-red-200">{callErrors.moment}</p>}
          </div>
          <button type="submit" disabled={callSending} className="btn-anim px-5 py-3 rounded-full bg-white text-secondary font-semibold disabled:opacity-70">
            {callSending ? "Envoi en cours…" : "Demander l’appel"}
          </button>
          {callSendError && <p className="text-sm text-red-200" role="alert">{callSendError}</p>}
        </div>
      </form>
      )}
    </div>
  );
};

export default QuoteForm;
