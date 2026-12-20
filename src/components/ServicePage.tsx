import React, { useEffect } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Footer from "./Footer";

const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen bg-white text-secondary font-sans">
      <Navbar />
      <main id="contenu">
        <article className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="mb-4">
              <a href="/" className="text-primary font-semibold underline">
                Retour à l’accueil
              </a>
            </p>
            <p className="text-sm font-semibold text-primary mb-4">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-8 leading-tight">
              {page.heading}
            </h1>
            {page.image ? (
              <img
                src={page.image}
                alt={page.imageAlt || page.heading}
                width={800}
                height={450}
                className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl mb-8"
              />
            ) : null}
            <p className="text-lg text-gray-600 leading-8 mb-12">{page.intro}</p>
            {page.sections?.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-secondary mb-4">
                  {section.heading}
                </h2>
                <p className="text-gray-600 leading-8">{section.text}</p>
              </section>
            ))}
            {page.points.length ? (
              <ul className="space-y-5 mb-10">
                {page.points.map((point) => (
                  <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
                    <span className="text-primary" aria-hidden="true">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {page.closingSections?.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="text-2xl font-heading font-bold text-secondary mb-4">
                  {section.heading}
                </h2>
                {section.heading === "Parlons de votre projet" ? (
                  <p className="text-gray-600 leading-8">
                    Contactez EVLE-Création pour échanger sur votre site internet :{" "}
                    <a href="mailto:williams@evle-dev.fr" className="text-primary font-semibold underline">
                      williams@evle-dev.fr
                    </a>
                    {" · "}
                    <a href="tel:+33746196409" className="text-primary font-semibold underline">
                      07 46 19 64 09
                    </a>
                    .
                  </p>
                ) : (
                  <p className="text-gray-600 leading-8">{section.text}</p>
                )}
              </section>
            ))}
            {page.offerPrice ? (
              <section className="mb-10 rounded-3xl border border-gray-100 bg-[#f7f7f8] p-6">
                <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                  {page.offerTitle || "Cette offre"}
                </h2>
                <p className="text-primary font-bold text-lg mb-3">{page.offerPrice}</p>
                {page.delay ? <p className="text-gray-700 leading-relaxed mb-2">{page.delay}</p> : null}
                {page.delivered ? <p className="text-gray-700 leading-relaxed mb-2">{page.delivered}</p> : null}
                {page.extra ? <p className="text-gray-700 leading-relaxed">{page.extra}</p> : null}
                <p className="mt-4">
                  <a href="/#tarifs" className="text-primary font-semibold underline">
                    Voir le détail des tarifs
                  </a>
                </p>
              </section>
            ) : null}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <a
                href="#devis"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold whitespace-nowrap"
              >
                Écrire le projet
              </a>
            </div>
          </div>
        </article>
        <Contact compact showDiagnostic={page.path === "/securite"} />
      </main>
      <Footer compact />
    </div>
  );
};

export default ServicePage;
