import React from "react";
import { QUOTE_EXAMPLES } from "../constants";

const Offers: React.FC = () => {
  return (
    <section id="offers" className="py-10 sm:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="tarifs" className="scroll-mt-28">
          <h2 className="text-3xl font-heading font-bold text-secondary mb-3 text-center">
            Tarifs
          </h2>
          <p className="text-gray-600 text-sm text-center max-w-2xl mx-auto mb-4 leading-relaxed">
            Tous les prix sont indiqués TTC. Le détail du délai, de ce qui est remis et des suppléments est précisé dans le devis.
          </p>
          <ul className="max-w-xl mx-auto divide-y divide-gray-100 border border-gray-100 rounded-2xl">
            {QUOTE_EXAMPLES.map((example) => (
              <li key={example.title} className="px-4 py-3">
                <p className="sm:flex sm:items-baseline sm:justify-between sm:gap-3">
                  <span className="block font-bold text-secondary">{example.title}</span>
                  <span className="block text-primary font-bold sm:whitespace-nowrap">{example.price}</span>
                </p>
                <p className="text-sm text-gray-600 mt-1 leading-snug">{example.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Offers;
