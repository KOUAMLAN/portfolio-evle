import React, { useEffect } from "react";
import Footer from "./Footer";
import PageLinks from "./PageLinks";
import PagePhoto from "./PagePhoto";

const NotFound: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
    document.getElementById("lcp-copy")?.remove();
    document.getElementById("static-mobile-nav")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans overflow-x-hidden">
      <main id="contenu" className="flex-1">
        <article className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-3">EVLE-Création</p>
            <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-secondary mb-3 leading-tight">
              Cette page n’existe pas
            </h1>
            <p className="text-lg leading-8 mb-6 text-gray-600">
              L’adresse demandée est introuvable. Vous pouvez revenir à l’accueil, ouvrir une page de
              prestation, ou appeler.
            </p>
            <PagePhoto path="/404" />
            <p className="mb-4">
              <a href="/" className="text-primary font-semibold underline">
                Retour à l’accueil
              </a>
            </p>
            <PageLinks />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
