import React, { useEffect } from "react";
import Contact from "./Contact";
import Footer from "./Footer";

const QUESTIONS = [
  {
    question: "Que propose EVLE-Création ?",
    reponse:
      "La création de site, la boutique en ligne, la reprise d’un site déjà en ligne, la maintenance et le diagnostic. Chaque prestation a sa page, avec le détail de ce qui est fait.",
  },
  {
    question: "À qui s’adresse ce travail ?",
    reponse:
      "Aux artisans, commerçants, formateurs et petites entreprises qui veulent un site lisible, avec le téléphone et le devis faciles à trouver.",
  },
  {
    question: "Combien coûte un site ?",
    reponse:
      "Un site vitrine commence à partir de 500 €. Une boutique commence à partir de 1 200 €. La reprise est à 250 €, le diagnostic ciblé à 150 €. Le montant exact est indiqué dans le devis.",
  },
  {
    question: "Quelle est la différence entre une réalisation et une démonstration ?",
    reponse:
      "Une réalisation est un travail réel : une commande client, ou le site EVLE-Création lui-même. Une démonstration est un exemple de métier. Elle n’est pas une commande client.",
  },
  {
    question: "Y a-t-il des avis clients publiés ici ?",
    reponse:
      "Aucun avis client n’est publié sur ce site. Les travaux réels sont présentés dans les réalisations, sans témoignage inventé.",
  },
  {
    question: "Comment vous contacter ?",
    reponse:
      "Par téléphone au 07 46 19 64 09, par e-mail à williams@evle-dev.fr, ou avec le formulaire de devis. Le délai de réponse dépend du message reçu.",
  },
  {
    question: "Le site fonctionne-t-il sur téléphone ?",
    reponse:
      "Oui. Les sites sont prévus pour rester lisibles sur ordinateur, tablette et mobile, avec le numéro cliquable.",
  },
  {
    question: "Travaillez-vous seulement à La Charité-sur-Loire ?",
    reponse:
      "L’activité est basée à La Charité-sur-Loire. Le travail peut aussi se faire à distance, selon le projet.",
  },
];

const QuestionsPage: React.FC = () => {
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
              Questions fréquentes
            </h1>
            <p className="text-lg text-gray-600 leading-8 mb-10">
              Les réponses utiles avant d’appeler ou de demander un devis.
            </p>

            <div className="space-y-8">
              {QUESTIONS.map((item) => (
                <section key={item.question}>
                  <h2 className="text-2xl font-heading font-bold text-secondary mb-3">{item.question}</h2>
                  <p className="text-gray-600 leading-8">{item.reponse}</p>
                </section>
              ))}
            </div>

            <p className="mt-10">
              <a href="/tarifs" className="text-primary font-semibold underline">
                Voir le détail des tarifs
              </a>
            </p>
          </div>
        </article>
        <Contact compact showDiagnostic={false} showCallback={false} />
      </main>
      <Footer />
    </div>
  );
};

export default QuestionsPage;
