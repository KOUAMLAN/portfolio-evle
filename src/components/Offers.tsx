import React from "react";
import { motion } from "framer-motion";
import { OFFERS, METHOD, QUOTE_EXAMPLES } from "../constants";

const Offers: React.FC = () => {
  return (
    <section id="offers" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-heading font-bold text-secondary mb-4">
            Prestations
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Quatre offres, toujours au service du même résultat : des visiteurs
            qui appellent, demandent un devis, réservent ou achètent.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mb-20">
          {OFFERS.map((offer, index) => (
            <motion.article
              key={offer.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
              className="oc-card bg-white border border-gray-100 rounded-3xl p-8 shadow-sm"
            >
              <h3 className="text-lg font-bold text-secondary mb-4">
                {offer.title}
              </h3>
              <ul className="space-y-2 text-gray-600 text-sm leading-relaxed">
                {offer.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div id="tarifs" className="scroll-mt-28 mb-16">
          <h3 className="text-xl font-heading font-bold text-secondary mb-3 text-center">
            Tarifs
          </h3>
          <p className="text-gray-600 text-sm text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €.
            Chaque tarif indique le délai indicatif, ce qui est remis, et ce qui peut entraîner un supplément. Le paiement en ligne d’une boutique n’est pas inclus, sauf s’il figure au devis.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUOTE_EXAMPLES.map((example) => (
              <article key={example.title} className="border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h4 className="font-bold text-secondary">{example.title}</h4>
                <p className="text-primary font-bold text-lg mt-2">{example.price}</p>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{example.detail}</p>
                <p className="text-sm text-gray-700 mt-3 leading-relaxed">{example.delay}</p>
                <p className="text-sm text-gray-700 mt-2 leading-relaxed">{example.delivered}</p>
                <p className="text-sm text-gray-700 mt-2 leading-relaxed">{example.extra}</p>
                <p className="text-sm font-semibold text-secondary mt-4">Inclus</p>
                <ul className="mt-2 space-y-1 text-sm text-gray-700 leading-relaxed">
                  {example.included.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
                <p className="text-sm font-semibold text-secondary mt-4">Non inclus</p>
                <ul className="mt-2 space-y-1 text-sm text-gray-600 leading-relaxed">
                  {example.excluded.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          <h3 className="text-xl font-heading font-bold text-secondary mb-6">
            Méthode EVLE-Création
          </h3>
          <ol className="grid md:grid-cols-2 gap-4">
            {METHOD.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                <span className="shrink-0 w-7 h-7 rounded-full bg-blue-50 text-primary font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

export default Offers;
