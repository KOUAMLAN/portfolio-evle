import React, { useEffect } from "react";
import { PERSONAL_INFO } from "../personal";
import { REALISATIONS } from "../realisations";
import { playSiteMotion } from "../motion";

const Realisations: React.FC = () => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      playSiteMotion();
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="scroll-mt-28 py-16 sm:py-24 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-4"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Un site utile présente l’activité et donne envie d’appeler.
          Cliquez une carte pour ouvrir le site du métier, avec ses animations.
        </p>
        <p className="text-center mb-10">
          <a
            href="/demos/index.html"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
          >
            Ouvrir l’index des sites TPE et de la plateforme formateur
          </a>
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {REALISATIONS.map((item) => (
            <article
              key={item.id}
              className="carte-realisation bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex flex-col"
            >
              {item.demoHref ? (
                <a href={item.demoHref} className="carte-realisation-lien block">
                  {item.image ? (
                    <span className="carte-realisation-photo block overflow-hidden aspect-[16/10] bg-[#f7f7f8]">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </span>
                  ) : null}
                  <span className="block p-6 pb-3">
                    <span className="block text-sm font-semibold text-primary mb-2">{item.audience}</span>
                    <span className="block text-2xl font-heading font-bold text-secondary leading-snug mb-3">
                      {item.title}
                    </span>
                    <span className="block text-gray-700 leading-relaxed">
                      {item.paragraphs[0]}
                    </span>
                    {item.result ? (
                      <span className="block text-base font-semibold text-secondary leading-relaxed mt-3">
                        {item.result}
                      </span>
                    ) : null}
                    <span className="inline-flex mt-4 text-primary font-semibold">
                      {item.demoLabel || "Ouvrir le site"}
                    </span>
                  </span>
                </a>
              ) : null}
              <div className="px-6 pb-6 mt-auto">
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="btn-anim btn-call inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-secondary font-semibold"
                >
                  Appeler le {PERSONAL_INFO.phone}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-gray-700 leading-relaxed mb-4">
            Besoin d’un site pour présenter votre activité et recevoir des demandes ?
            Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-anim btn-call inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-secondary font-semibold"
            >
              Appeler le {PERSONAL_INFO.phone}
            </a>
            <a
              href="#devis"
              className="btn-anim inline-flex items-center justify-center px-6 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
            >
              Demander un devis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Realisations;
