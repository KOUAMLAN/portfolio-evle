import React, { useEffect, useState } from "react";
import { PERSONAL_INFO } from "../personal";
import { readSuccessfulSend, type MessageSentRecord } from "../messageSent";
import Footer from "./Footer";
import PagePhoto from "./PagePhoto";

function confirmationCopy(record: MessageSentRecord | null) {
  if (!record) {
    return {
      title: "Confirmation d’envoi",
      lead: "Cette page s’affiche après l’envoi d’une demande. Si vous n’avez pas encore écrit, utilisez le formulaire de devis.",
    };
  }
  if (record.kind === "diagnostic") {
    return {
      title: "Votre demande de diagnostic est bien arrivée",
      lead: "EVLE-Création a reçu votre demande. Vous pouvez rester serein : le message est enregistré, et une réponse vous sera envoyée.",
    };
  }
  if (record.kind === "appel") {
    return {
      title: "Votre demande d’appel est bien arrivée",
      lead: "EVLE-Création a reçu votre demande. Vous pouvez rester serein : le message est enregistré, et vous serez recontacté.",
    };
  }
  return {
    title: "Votre demande de devis est bien arrivée",
    lead: "EVLE-Création a reçu votre demande. Vous pouvez rester serein : le message est enregistré, et une réponse vous sera envoyée.",
  };
}

const MessageSentPage: React.FC = () => {
  const [record] = useState<MessageSentRecord | null>(() =>
    typeof window === "undefined" ? null : readSuccessfulSend()
  );

  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
    document.getElementById("lcp-copy")?.remove();
    document.getElementById("static-mobile-nav")?.remove();
  }, []);

  useEffect(() => {
    if (!record) return;
    const conversionId = String(record.at);
    const sendTracking = () => {
      const api = window as Window & {
        evleTrackContactConversion?: (conversionId?: string) => void;
        evleSetUetPid?: (email?: string, phone?: string) => void;
      };
      if (!api.evleTrackContactConversion || !api.evleSetUetPid) return false;
      api.evleTrackContactConversion(conversionId);
      api.evleSetUetPid(record.email || "", record.phone || "");
      return true;
    };
    if (sendTracking()) return;
    const retryId = window.setTimeout(sendTracking, 50);
    return () => window.clearTimeout(retryId);
  }, [record]);

  const email = record?.email?.trim() || "";
  const phone = record?.phone?.trim() || "";
  const sent = Boolean(record);
  const copy = confirmationCopy(record);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans overflow-x-hidden">
      <main id="contenu" className="flex-1">
        <article className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="page-stack message-sent">
            <p className="text-sm font-semibold text-primary mb-3">EVLE-Création</p>
            <PagePhoto path="/message-envoye" />
            {sent ? (
              <>
                <div className="message-sent-check" aria-hidden="true">
                  <svg viewBox="0 0 52 52" width="64" height="64">
                    <circle className="message-sent-check-circle" cx="26" cy="26" r="24" fill="none" />
                    <path className="message-sent-check-mark" fill="none" d="M14.5 27.2 22 34.5 37.5 18" />
                  </svg>
                </div>
                <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-secondary mb-3 leading-tight">
                  {copy.title}
                </h1>
                <p className="text-lg leading-8 mb-4 text-gray-700">{copy.lead}</p>
                <div className="message-sent-card">
                  {email ? (
                    <p className="text-base leading-7 mb-3 text-gray-700">
                      La réponse partira à l’adresse e-mail que vous avez indiquée&nbsp;:{" "}
                      <strong className="text-secondary" style={{ overflowWrap: "anywhere" }}>{email}</strong>
                    </p>
                  ) : phone ? (
                    <p className="text-base leading-7 mb-3 text-gray-700">
                      EVLE-Création vous répondra au numéro que vous avez indiqué&nbsp;:{" "}
                      <strong className="text-secondary">{phone}</strong>
                    </p>
                  ) : (
                    <p className="text-base leading-7 mb-3 text-gray-700">
                      EVLE-Création vous répondra à partir des coordonnées indiquées dans le formulaire.
                    </p>
                  )}
                  <p className="text-base leading-7 mb-3 text-gray-700">
                    Vous n’avez rien d’autre à renvoyer. Conservez cette page si vous le souhaitez.
                  </p>
                  <p className="text-base leading-7 text-gray-700">
                    Pour un échange plus rapide, appelez le{" "}
                    <a href={PERSONAL_INFO.phoneHref} className="text-primary font-semibold underline whitespace-nowrap">
                      {PERSONAL_INFO.phone}
                    </a>
                    , ou écrivez à{" "}
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary font-semibold underline">
                      {PERSONAL_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-secondary mb-3 leading-tight">
                  {copy.title}
                </h1>
                <p className="text-lg leading-8 mb-4 text-gray-700">{copy.lead}</p>
              </>
            )}
            <p className="flex flex-col sm:flex-row gap-3 mt-6">
              <a
                href={PERSONAL_INFO.phoneHref}
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
              >
                Appeler {PERSONAL_INFO.phone}
              </a>
              <a
                href="/"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-secondary bg-white border border-gray-200 font-semibold"
              >
                Retour à l’accueil
              </a>
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default MessageSentPage;
