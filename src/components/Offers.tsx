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
            Exemples de devis
          </h3>
          <p className="text-gray-600 text-sm text-center max-w-2xl mx-auto mb-8 leading-relaxed">
            Points de départ. Le devis écrit après l’échange indique le prix exact, les pages et le délai.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUOTE_EXAMPLES.map((example) => (
              <article key={example.title} className="border border-gray-100 rounded-2xl p-5 shadow-sm">
                <h4 className="font-bold text-secondary">{example.title}</h4>
                <p className="text-primary font-bold text-lg mt-2">À partir de {example.from}</p>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{example.detail}</p>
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
