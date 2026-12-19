import React from "react";
import { PERSONAL_INFO } from "../personal";
import { REVIEW_URL } from "../constants";

const QUESTIONS = [
  "Le devis était-il clair ?",
  "Le délai annoncé a-t-il été tenu ?",
  "Le site est-il simple à utiliser sur téléphone ?",
];

const Reviews: React.FC = () => {
  return (
    <section id="avis" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-heading font-bold text-secondary mb-4">
          Avis clients
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
        <p className="text-gray-600 leading-relaxed mb-8">
          Seuls les avis laissés par des clients sont publiés. EVLE-Création n’écrit pas
          de témoignages à leur place. Après une mission, le client peut répondre à trois questions.
        </p>
        <ul className="text-left max-w-md mx-auto space-y-3 mb-8">
          {QUESTIONS.map((question) => (
            <li key={question} className="bg-[#f7f7f8] rounded-xl px-4 py-3 text-secondary font-medium">
              {question}
            </li>
          ))}
        </ul>
        <a
          href={REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
        >
          Laisser un avis
        </a>
        <p className="text-sm text-gray-600 mt-6">
          Un projet en cours ? Appelez le{" "}
          <a href={PERSONAL_INFO.phoneHref} className="font-semibold text-secondary">
            {PERSONAL_INFO.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default Reviews;
