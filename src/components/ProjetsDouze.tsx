import React, { useEffect } from "react";
import { PROJETS_12 } from "../projets12";
import { playSiteMotion } from "../motion";

const ProjetsDouze: React.FC = () => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      playSiteMotion();
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-10 sm:py-12 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="projets-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3"
        >
          Mes 12 projets
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-8">
          Chaque carte ouvre le projet correspondant, avec le scénario et le code d’origine.
          Les pages de formation restent des projets personnels. Seul le site de nettoyage est présenté comme une commande client déjà mentionnée ici.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJETS_12.map((projet) => (
            <article
              key={projet.id}
              className="projet12-card bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex flex-col min-w-0"
            >
              <div
                className="projet12-preview"
                style={{ background: projet.fond }}
              >
                {projet.image ? (
                  <img
                    src={projet.image}
                    alt={projet.imageAlt}
                    className="projet12-image"
                  />
                ) : (
                  <p className="projet12-fallback">{projet.titre}</p>
                )}
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <p className="text-sm font-semibold text-primary">
                  Projet {projet.numero} · {projet.statut}
                </p>
                <h3 className="text-2xl font-heading font-bold text-secondary">
                  {projet.titre}
                </h3>
                <p className="text-gray-700 leading-relaxed">{projet.scenario}</p>
                <p className="text-sm text-gray-500">{projet.source}</p>
                {projet.href ? (
                  <a
                    href={projet.href}
                    className="mt-auto inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold w-full sm:w-auto"
                  >
                    {projet.disponible ? `Ouvrir ${projet.titre}` : "Voir l’état de la source"}
                  </a>
                ) : (
                  <p className="mt-auto text-sm font-semibold text-secondary">
                    Page non publiée : source absente.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjetsDouze;
