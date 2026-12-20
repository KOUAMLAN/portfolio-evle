import React from "react";

const PREUVES = [
  "Le site EVLE-Création est public : pages, téléphone et formulaire de devis peuvent être ouverts.",
  "Les démonstrations de métier sont indiquées comme des exemples, pas comme des sites clients.",
  "Aucun témoignage n’est rédigé à la place d’un client.",
];

const QUESTIONS = [
  "Le devis était-il clair ?",
  "Le délai annoncé a-t-il été tenu ?",
  "Le site est-il simple à utiliser sur téléphone ?",
];

const Reviews: React.FC = () => {
  return (
    <section id="avis" className="py-10 sm:py-12 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-heading font-bold text-secondary mb-4">
          Ce qui peut être vérifié
        </h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
        <ul className="text-left max-w-2xl mx-auto space-y-3 mb-10">
          {PREUVES.map((preuve) => (
            <li key={preuve} className="bg-[#f7f7f8] rounded-xl px-4 py-3 text-secondary leading-relaxed">
              {preuve}
            </li>
          ))}
        </ul>

        <h3 className="text-2xl font-heading font-bold text-secondary mb-4">
          Avis clients
        </h3>
        <p className="text-gray-600 leading-relaxed mb-8">
          Seuls les avis laissés par des clients sont publiés. EVLE-Création n’écrit pas
          de témoignages à leur place. Aucune page d’avis publique, ouvrable sans connexion, n’est proposée ici.
          Pour un retour après une mission, le client peut appeler ou écrire.
        </p>
        <ul className="text-left max-w-md mx-auto space-y-3 mb-8">
          {QUESTIONS.map((question) => (
            <li key={question} className="bg-[#f7f7f8] rounded-xl px-4 py-3 text-secondary font-medium">
              {question}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Reviews;
