import React from "react";
import { PERSONAL_INFO } from "../personal";

const AvisClients: React.FC = () => {
  return (
    <section id="avis" aria-labelledby="avis-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="avis-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
          Avis clients
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          La fiche Google d’EVLE-Création est publiée. Aucun avis n’était visible sur cette fiche. Aucun avis n’est inventé sur ce site.
        </p>
        <p className="text-center">
          <a
            href={PERSONAL_INFO.googleMaps}
            className="text-primary font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir la fiche Google
          </a>
          {" · "}
          <a
            href={PERSONAL_INFO.googleMaps}
            className="text-primary font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir sur Google Maps
          </a>
        </p>
      </div>
    </section>
  );
};

export default AvisClients;
