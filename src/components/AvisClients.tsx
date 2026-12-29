import React from "react";
import { PERSONAL_INFO } from "../personal";
import { GOOGLE_REVIEWS_LISTING } from "../googleReviews";

const AvisClients: React.FC = () => {
  return (
    <section id="avis" aria-labelledby="avis-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="avis-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-2">
          Avis clients
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto leading-relaxed mb-2">
          Source : fiche Google « {GOOGLE_REVIEWS_LISTING.name} », {GOOGLE_REVIEWS_LISTING.category}.
          Cette fiche affiche le site {GOOGLE_REVIEWS_LISTING.website} et le téléphone {GOOGLE_REVIEWS_LISTING.phone}.
        </p>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Consultée le {GOOGLE_REVIEWS_LISTING.consultedOn}. Aucun avis n’était visible sur cette fiche à cette date.
          Les avis, s’il y en a, se lisent uniquement sur Google.
        </p>
        <div className="max-w-3xl mx-auto text-center mt-6">
          <p className="text-secondary font-semibold mb-2">
            Vous avez travaillé avec EVLE-Création ?
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Votre avis peut aider d’autres artisans, commerçants et petites entreprises à choisir leur prestataire. Partagez votre expérience sur Google.
          </p>
          <div className="avis-actions">
            <a
              href={PERSONAL_INFO.googleReviews}
              className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lire les avis sur Google
            </a>
            <a
              href={PERSONAL_INFO.googleReviews}
              className="btn-anim avis-btn-secondary inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Laisser un avis sur Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AvisClients;
