import React from "react";

const ProjetsDouze: React.FC = () => {
  return (
    <section
      id="projets"
      aria-labelledby="projets-title"
      className="scroll-mt-28 py-4 sm:py-6 bg-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="projets-title" className="text-2xl sm:text-3xl font-heading font-extrabold text-secondary mb-2">
          Mes 12 projets
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          Exercices de formation. Ce ne sont pas des commandes clients.
        </p>
        <a
          href="/demos/index.html#projets"
          className="text-primary font-semibold"
        >
          Voir les 12 projets
        </a>
      </div>
    </section>
  );
};

export default ProjetsDouze;
