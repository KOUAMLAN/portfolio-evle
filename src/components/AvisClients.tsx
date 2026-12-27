import React from "react";
import { PERSONAL_INFO } from "../personal";

const AvisClients: React.FC = () => {
  return (
    <section id="avis" aria-labelledby="avis-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="avis-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
          Avis clients
        </h2>
        <p className="text-secondary font-semibold text-center max-w-2xl mx-auto leading-relaxed mb-2">
          Vous avez travaillé avec EVLE-Création ?
        </p>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Votre avis peut aider d’autres artisans, commerçants et petites entreprises à choisir leur prestataire. Partagez votre expérience sur Google.
        </p>
        <p className="text-center">
          <a
            href={PERSONAL_INFO.googleMaps}
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Laisser un avis sur Google
          </a>
        </p>
      </div>
    </section>
  );
};

export default AvisClients;
