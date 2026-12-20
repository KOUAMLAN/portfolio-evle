import React from "react";
import { PERSONAL_INFO } from "../personal";

const POINTS = [
  "Une page par formation, avec le programme et le public",
  "Les dates de session et le nombre de places",
  "Un bouton pour s’inscrire ou demander un devis",
  "Un appel direct vers le formateur",
];

const Formateurs: React.FC = () => {
  return (
    <section id="formateurs" className="py-10 sm:py-12 bg-[#f7f7f8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-heading font-bold text-secondary mb-4 text-center">
          Formateurs
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-gray-600 leading-relaxed text-center max-w-2xl mx-auto mb-8">
          Vous formez des particuliers ou des équipes. EVLE-Création met en ligne
          vos programmes, vos dates et l’inscription, sur une plateforme de formation en ligne.
        </p>
        <ul className="space-y-3 mb-8 max-w-xl mx-auto">
          {POINTS.map((point) => (
            <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
              <span className="text-primary" aria-hidden="true">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
          <a
            href="/demos/metiers/formateur/index.html"
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
          >
            Voir la plateforme de formation
          </a>
          <a
            href="/formation"
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
          >
            Lire l’offre formation
          </a>
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Formateurs;
