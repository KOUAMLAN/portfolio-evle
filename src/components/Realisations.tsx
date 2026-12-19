import React from "react";
import { PERSONAL_INFO } from "../personal";
import { ACTIVITY_CASES, CLEANING_CASE, Realisation } from "../realisations";

const CaseArticle: React.FC<{ item: Realisation; featured?: boolean }> = ({
  item,
  featured = false,
}) => {
  return (
    <article
      className={
        featured
          ? "bg-[#f7f7f8] border border-gray-200 rounded-3xl p-6 sm:p-10 mb-8"
          : "bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm mb-6"
      }
    >
      <p className="text-sm font-semibold text-primary mb-3">
        {item.kind === "reel" ? "Cas réel" : "Exemple concret"} · {item.audience}
      </p>
      <h3 className="text-2xl font-heading font-bold text-secondary mb-4 leading-snug">
        {item.title}
      </h3>
      {item.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-gray-700 leading-relaxed mb-4">
          {paragraph}
        </p>
      ))}
      <ul className="grid sm:grid-cols-2 gap-2 mb-6">
        {item.points.map((point) => (
          <li key={point} className="flex gap-2 text-gray-700">
            <span className="text-primary" aria-hidden="true">•</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {item.result ? (
        <p className="text-lg font-semibold text-secondary leading-relaxed mb-6">
          {item.result}
        </p>
      ) : (
        <p className="text-gray-700 leading-relaxed mb-6">
          Ce contenu montre ce que le visiteur doit trouver pour appeler ou demander un devis.
        </p>
      )}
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
  );
};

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

        <CaseArticle item={CLEANING_CASE} featured />

        <h3 className="text-2xl font-heading font-bold text-secondary text-center mb-3">
          Pour votre activité
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-8">
          Chaque fiche décrit le contenu du site, ce que le visiteur peut faire,
          et le tarif de départ confirmé au devis.
        </p>

        {ACTIVITY_CASES.map((item) => (
          <CaseArticle key={item.id} item={item} />
        ))}

        <div className="text-center mt-4">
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
