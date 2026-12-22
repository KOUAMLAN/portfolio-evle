import React from "react";
import { PROJETS_12 } from "../projets12";

const ProjetsDouze: React.FC = () => {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-8 sm:py-10 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="projets-title"
          className="text-2xl sm:text-3xl font-heading font-extrabold text-secondary text-center mb-2"
        >
          Mes 12 projets
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-5">
          Projets de formation, regroupés ici. Chaque lien ouvre la page du projet.
          Ce ne sont pas des commandes clients.
        </p>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {PROJETS_12.map((projet) => (
            <li key={projet.id}>
              {projet.href ? (
                <a
                  href={projet.href}
                  className="flex items-center justify-between gap-3 min-h-[44px] px-4 py-3 rounded-xl border border-gray-200 bg-[#f7f7f8] text-secondary font-semibold hover:border-primary hover:text-primary"
                >
                  <span>
                    {projet.numero}. {projet.titre}
                  </span>
                  <span className="text-xs font-medium text-gray-500 shrink-0">
                    {projet.statut}
                  </span>
                </a>
              ) : (
                <p className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600">
                  {projet.numero}. {projet.titre} · page non publiée
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProjetsDouze;
