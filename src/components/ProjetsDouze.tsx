import React from "react";
import { PROJETS_12 } from "../projets12";

const ProjetsDouze: React.FC = () => {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-4 sm:py-6 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="projets-title" className="text-2xl sm:text-3xl font-heading font-extrabold text-secondary text-center mb-2">
          Mes 12 projets
        </h2>
        <p className="text-sm text-gray-600 text-center leading-relaxed mb-3">
          Exercices de formation. Ce ne sont pas des commandes clients.
        </p>
        <ol className="site-card space-y-1">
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
      </div>
    </section>
  );
};

export default ProjetsDouze;
