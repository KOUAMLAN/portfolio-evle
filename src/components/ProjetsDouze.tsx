import React from "react";
import { PROJETS_12 } from "../projets12";

const EXEMPLES = ["booki", "nina-carducci", "kasa"]
  .map((id) => PROJETS_12.find((projet) => projet.id === id))
  .filter((projet): projet is (typeof PROJETS_12)[number] => Boolean(projet));

const ProjetsDouze: React.FC = () => {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-6 sm:py-8 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="projets-title"
          className="text-2xl font-heading font-extrabold text-secondary text-center mb-2"
        >
          Mes 12 projets
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Trois exemples de formation, puis les autres pages. Ce ne sont pas des commandes clients.
        </p>

        <ul className="flex flex-wrap gap-2 justify-center mb-4">
          {EXEMPLES.map((projet) =>
            projet.href ? (
              <li key={projet.id}>
                <a
                  href={projet.href}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-[#f7f7f8] border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
                >
                  {projet.titre}
                </a>
              </li>
            ) : null
          )}
        </ul>

        <details className="max-w-xl mx-auto rounded-2xl border border-gray-200 bg-[#f7f7f8] px-4 py-3">
          <summary className="cursor-pointer font-semibold text-secondary">
            Voir les 12 projets de formation
          </summary>
          <ol className="mt-3 space-y-1">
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
