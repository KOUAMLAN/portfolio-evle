import React from "react";

const PriceStrip: React.FC = () => {
  return (
    <section
      id="tarifs-pages"
      aria-labelledby="tarifs-pages-title"
      className="scroll-mt-28 py-8 sm:py-10 bg-[#f7f7f8]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          id="tarifs-pages-title"
          className="text-2xl sm:text-3xl font-heading font-bold text-secondary mb-3"
        >
          Tarifs
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed mb-6">
          Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €.
          Ces tarifs correspondent aux services ci-dessus. Le détail de chaque offre est plus bas.
        </p>
        <a
          href="#tarifs"
          className="btn-anim inline-flex items-center justify-center px-6 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
        >
          Voir le détail des tarifs
        </a>
      </div>
    </section>
  );
};

export default PriceStrip;
