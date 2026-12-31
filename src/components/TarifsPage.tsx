import React, { useEffect } from "react";
import { QUOTE_EXAMPLES } from "../constants";
import Contact from "./Contact";
import Footer from "./Footer";
import PagePhoto from "./PagePhoto";

const TarifsPage: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-2">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-2 leading-tight">
              Tarifs
            </h1>
            <p className="text-base text-gray-600 leading-7 mb-4">
              Prix TTC. L’hébergement et le nom de domaine ne sont pas inclus, sauf s’ils figurent au devis. Aucun tarif d’hébergement ni coût annuel n’est publié ici. Le délai est fixé dans le devis.
            </p>
            <PagePhoto path="/tarifs" />

            <div className="space-y-3">
              {QUOTE_EXAMPLES.map((example) => (
                <section key={example.title} className="site-card bg-[#f7f7f8]">
                  <h2 className="text-xl font-heading font-bold text-secondary mb-1">{example.title}</h2>
                  <p className="text-primary font-bold text-lg mb-2">{example.price}</p>
                  <p className="text-gray-700 leading-relaxed mb-2">{example.detail}</p>
                  <p className="text-gray-700 leading-relaxed mb-2">{example.delay}</p>
                  <h3 className="font-heading font-bold text-secondary mb-1">Inclus</h3>
                  <ul className="space-y-0.5 mb-2">
                    {example.included.map((item) => (
                      <li key={item} className="text-gray-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-heading font-bold text-secondary mb-1">Non inclus</h3>
                  <ul className="space-y-0.5">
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
        <Contact compact showDevis showDiagnostic={false} showCallback={false} showDetails={false} />
      </main>
      <Footer />
    </div>
  );
};

export default TarifsPage;
