import React, { useEffect } from "react";
import { PERSONAL_INFO } from "../personal";
import { GOOGLE_REVIEWS_LISTING } from "../googleReviews";
import Contact from "./Contact";
import Footer from "./Footer";

const AvisPage: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-2">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-2 leading-tight">
              Avis clients et coordonnées
            </h1>

            <section className="site-card mb-3">
              <h2 className="text-xl font-heading font-bold text-secondary mb-2">Coordonnées</h2>
              <p className="text-gray-700 leading-7">EVLE-Création</p>
              <p className="text-gray-700 leading-7">
                Téléphone{" "}
                <a href={PERSONAL_INFO.phoneHref} className="text-primary font-semibold">
                  {PERSONAL_INFO.phone}
                </a>
              </p>
              <p className="text-gray-700 leading-7">
                E-mail{" "}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary font-semibold">
                  {PERSONAL_INFO.email}
                </a>
              </p>
              <p className="text-gray-700 leading-7">
                Site{" "}
                <a href="https://evle-dev.fr/" className="text-primary font-semibold">
                  evle-dev.fr
                </a>
              </p>
              <p className="text-gray-700 leading-7">Basé à La Charité-sur-Loire. Travail possible à distance, en France.</p>
            </section>

            <section className="mb-3">
              <h2 className="text-xl font-heading font-bold text-secondary mb-2">Avis Google</h2>
              <p className="text-gray-700 leading-7 mb-2">
                Source : fiche Google « {GOOGLE_REVIEWS_LISTING.name} », {GOOGLE_REVIEWS_LISTING.category}.
                Cette fiche affiche le site {GOOGLE_REVIEWS_LISTING.website} et le téléphone {GOOGLE_REVIEWS_LISTING.phone}.
              </p>
              <p className="text-gray-700 leading-7 mb-3">
                Consultée le {GOOGLE_REVIEWS_LISTING.consultedOn}. Aucun avis n’était visible sur cette fiche à cette date.
                Les avis, s’il y en a, se lisent uniquement sur Google.
              </p>
            </section>

            <section className="site-card mb-3 text-center">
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
            </section>
          </div>
        </article>
        <Contact compact showDevis showDiagnostic={false} showCallback={false} showDetails={false} />
      </main>
      <Footer />
    </div>
  );
};

export default AvisPage;
