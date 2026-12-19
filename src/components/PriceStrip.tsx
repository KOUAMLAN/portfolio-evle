import React from "react";
import { PAGE_PRICES } from "../prices";
import { PERSONAL_INFO } from "../personal";

const PriceStrip: React.FC = () => {
  return (
    <section
      id="tarifs-pages"
      aria-labelledby="tarifs-pages-title"
      className="scroll-mt-28 py-12 bg-[#f7f7f8]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="tarifs-pages-title"
          className="text-2xl sm:text-3xl font-heading font-bold text-secondary text-center mb-3"
        >
          Tarifs
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto leading-relaxed mb-8">
          Un beau site et un bon référencement ne suffisent pas. Appelez-moi
          maintenant : il vous faut un site qui convertit vos visiteurs en clients.
          Chaque prix indique ce qui est inclus et ce qui ne l’est pas.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {PAGE_PRICES.map((item) => (
            <li
              key={item.title}
              className="bg-white border border-gray-100 rounded-2xl p-5 text-left shadow-sm"
            >
              <p className="font-semibold text-secondary">{item.title}</p>
              <p className="text-primary font-bold text-lg mt-2">{item.price}</p>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">{item.detail}</p>
              <p className="text-sm font-semibold text-secondary mt-4">Inclus</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 leading-relaxed">
                {item.included.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-secondary mt-4">Non inclus</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-600 leading-relaxed">
                {item.excluded.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 text-center max-w-2xl mx-auto leading-relaxed mb-6">
          Le diagnostic ciblé à 150 € sert à voir ce qui bloque les appels et les devis.
          Appelez maintenant le {PERSONAL_INFO.phone} : on confirme le périmètre tout de
          suite, pour corriger ce qui empêche vos visiteurs de devenir clients.
        </p>
        <div className="flex justify-center">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-secondary font-semibold"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default PriceStrip;
