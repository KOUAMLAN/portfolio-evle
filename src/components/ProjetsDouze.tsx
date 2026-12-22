import React from "react";
import { PROJETS_12 } from "../projets12";

const ProjetsDouze: React.FC = () => {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-4 sm:py-5 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <details className="rounded-2xl border border-gray-200 bg-[#f7f7f8] px-4 py-3">
          <summary
            id="projets-title"
            className="cursor-pointer font-semibold text-secondary"
          >
            Projets de formation
          </summary>
          <p className="text-sm text-gray-600 leading-relaxed mt-3 mb-3">
            Exercices de formation. Ce ne sont pas des commandes clients.
          </p>
          <ol className="space-y-1">
            {PROJETS_12.map((projet) => (
              <li key={projet.id}>
                {projet.href ? (
                  <a href={projet.href} className="text-primary font-semibold">
                    {projet.numero}. {projet.titre}
                  </a>
                ) : (
                  <span className="text-gray-600">
                    {projet.numero}. {projet.titre} · page non publiée
                  </span>
                )}
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
};

export default ProjetsDouze;
