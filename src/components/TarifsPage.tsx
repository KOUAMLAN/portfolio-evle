import React, { useEffect } from "react";
import { QUOTE_EXAMPLES } from "../constants";
import Contact from "./Contact";
import Footer from "./Footer";

const TarifsPage: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-32 pb-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="mb-4">
              <a href="/" className="text-primary font-semibold underline">
                Retour à l’accueil
              </a>
            </p>
            <p className="text-sm font-semibold text-primary mb-4">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-4 leading-tight">
              Tarifs
            </h1>
            <p className="text-lg text-gray-600 leading-8 mb-10">
              Les montants ci-dessous sont des points de départ. Le délai, ce qui est remis et les suppléments sont précisés dans le devis.
            </p>

            <div className="space-y-6">
              {QUOTE_EXAMPLES.map((example) => (
                <section key={example.title} className="rounded-3xl border border-gray-100 bg-[#f7f7f8] p-6">
                  <h2 className="text-2xl font-heading font-bold text-secondary mb-1">{example.title}</h2>
                  <p className="text-primary font-bold text-lg mb-3">{example.price}</p>
                  <p className="text-gray-700 leading-relaxed mb-3">{example.detail}</p>
                  <p className="text-gray-700 leading-relaxed mb-2">{example.delay}</p>
                  <p className="text-gray-700 leading-relaxed mb-2">{example.delivered}</p>
                  <p className="text-gray-700 leading-relaxed mb-4">{example.extra}</p>
                  <h3 className="font-heading font-bold text-secondary mb-2">Inclus</h3>
                  <ul className="space-y-1 mb-4">
                    {example.included.map((item) => (
                      <li key={item} className="text-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-heading font-bold text-secondary mb-2">Non inclus</h3>
                  <ul className="space-y-1">
                    {example.excluded.map((item) => (
                      <li key={item} className="text-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </article>
        <Contact compact showDiagnostic={false} showCallback={false} />
      </main>
      <Footer />
    </div>
  );
};

export default TarifsPage;
