import React from "react";
import { PERSONAL_INFO } from "../personal";
import { ACTIVITY_CASES, CLEANING_CASE } from "../realisations";

const Realisations: React.FC = () => {
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="scroll-mt-28 py-16 sm:py-24 bg-white"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-4"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-10">
          Un site utile présente l’activité et donne envie d’appeler. Voici un cas réel,
          puis des exemples concrets selon votre métier.
        </p>

        <article className="bg-[#f7f7f8] border border-gray-200 rounded-3xl p-6 sm:p-10 mb-10">
          <p className="text-sm font-semibold text-primary mb-3">{CLEANING_CASE.audience}</p>
          <h3 className="text-2xl font-heading font-bold text-secondary mb-4 leading-snug">
            {CLEANING_CASE.title}
          </h3>
          {CLEANING_CASE.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
          <ul className="grid sm:grid-cols-2 gap-2 mb-6">
            {CLEANING_CASE.points.map((point) => (
              <li key={point} className="flex gap-2 text-gray-700">
                <span className="text-primary" aria-hidden="true">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-lg font-semibold text-secondary leading-relaxed mb-6">
            {CLEANING_CASE.result}
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Besoin d’un site pour présenter votre activité et recevoir des demandes ?
            Appelez-moi.
          </p>
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-6 py-3 rounded-full text-white bg-secondary font-semibold"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
        </article>

        <h3 className="text-2xl font-heading font-bold text-secondary text-center mb-3">
          Pour votre activité
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-8">
          Chaque fiche dit ce que le visiteur doit trouver, puis comment vous joindre.
          Le tarif de départ est confirmé au devis.
        </p>

        <ul className="grid md:grid-cols-2 gap-4 mb-10">
          {ACTIVITY_CASES.map((item) => (
            <li
              key={item.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-primary mb-2">{item.audience}</p>
              <h4 className="text-lg font-heading font-bold text-secondary mb-3 leading-snug">
                {item.title}
              </h4>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm text-gray-600 leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
              <ul className="space-y-1 text-sm text-gray-700 mb-4">
                {item.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="btn-anim inline-flex items-center justify-center px-4 py-2 rounded-full text-white bg-primary font-semibold text-sm"
              >
                Appeler le {PERSONAL_INFO.phone}
              </a>
            </li>
          ))}
        </ul>

        <div className="text-center">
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
