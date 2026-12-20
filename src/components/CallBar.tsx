import React, { useEffect, useState } from "react";
import { PERSONAL_INFO } from "../personal";

function arrivalLabel() {
  const ref = document.referrer.toLowerCase();
  const query = window.location.search.toLowerCase();
  if (/[?&](utm_source|appel|gclid|gbraid|wbraid)=/.test(query) || /google\.|bing\.|qwant\.|yahoo\.|duckduckgo\.|googleads\./.test(ref)) {
    return "Vous arrivez de la recherche. Appelez directement.";
  }
  if (/facebook\.|instagram\.|linkedin\.|tiktok\.|twitter\.|x\.com|whatsapp\./.test(ref)) {
    return "Vous arrivez d’un réseau. Appelez directement.";
  }
  return "";
}

const CallBar: React.FC = () => {
  const [label, setLabel] = useState("");

  useEffect(() => {
    setLabel(arrivalLabel());
  }, []);

  return (
    <div className="appel-barre" role="region" aria-label="Appel direct">
      {label ? <p className="appel-barre-source">{label}</p> : null}
      <a href={PERSONAL_INFO.phoneHref} className="appel-barre-lien btn-call">
        Appel direct {PERSONAL_INFO.phone}
      </a>
    </div>
  );
};

export default CallBar;
