import React, { useEffect, useState } from "react";

type ConsentApi = Window & {
  evleReadAnalyticsConsent?: () => string | null;
  evleGrantAnalyticsConsent?: () => void;
  evleDenyAnalyticsConsent?: () => void;
};

const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const readConsent = () => {
      const fromApi = (window as ConsentApi).evleReadAnalyticsConsent?.();
      if (fromApi === "granted" || fromApi === "denied") return fromApi;
      try {
        return localStorage.getItem("evle-analytics-consent");
      } catch {
        return null;
      }
    };

    const syncBanner = () => {
      const consent = readConsent();
      setVisible(consent !== "granted" && consent !== "denied");
    };

    syncBanner();
    const retryId = window.setTimeout(syncBanner, 0);

    const open = () => setVisible(true);
    window.addEventListener("evle-open-consent", open);
    return () => {
      window.clearTimeout(retryId);
      window.removeEventListener("evle-open-consent", open);
      document.body.classList.remove("cookie-banner-open");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookie-banner-open", visible);
  }, [visible]);

  if (!visible) return null;

  const accept = () => {
    const grant = (window as ConsentApi).evleGrantAnalyticsConsent;
    if (grant) {
      grant();
      setVisible(false);
      return;
    }
    window.setTimeout(() => {
      (window as ConsentApi).evleGrantAnalyticsConsent?.();
      setVisible(false);
    }, 50);
  };

  const refuse = () => {
    const deny = (window as ConsentApi).evleDenyAnalyticsConsent;
    if (deny) {
      deny();
      setVisible(false);
      return;
    }
    window.setTimeout(() => {
      (window as ConsentApi).evleDenyAnalyticsConsent?.();
      setVisible(false);
    }, 50);
  };

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-text"
    >
      <p id="cookie-banner-title" className="cookie-banner-title">
        Mesure d’audience
      </p>
      <p id="cookie-banner-text" className="cookie-banner-text">
        Google Analytics, Tag Manager, la balise Google Ads et la balise
        Microsoft Advertising ne se chargent qu’avec votre accord. Ils aident à
        comprendre les visites et à mesurer les demandes envoyées depuis les
        annonces. L’appel et le devis restent disponibles sans accepter.{" "}
        <a href="/confidentialite/">Politique de confidentialité</a>
      </p>
      <div className="cookie-banner-actions">
        <button type="button" className="cookie-banner-accept" onClick={accept}>
          Accepter
        </button>
        <button type="button" className="cookie-banner-refuse" onClick={refuse}>
          Refuser
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
