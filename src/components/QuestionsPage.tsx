import React, { useEffect } from "react";
import { QuestionText } from "../keepQuestionMark";
import Contact from "./Contact";
import Footer from "./Footer";
import PageLinks from "./PageLinks";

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
      "Tous les prix sont TTC. Un site vitrine, y compris un site formateur, commence à partir de 500 € TTC. Une boutique commence à partir de 1 200 € TTC. La plateforme de formation en ligne commence à partir de 1 290 € TTC. La reprise est à 250 € TTC, le diagnostic ciblé à 150 € TTC. Le montant exact est indiqué dans le devis.",
  },
  {
    question: "Quelle est la différence entre un site livré et un exemple ?",
    reponse:
      "Un site livré est une réalisation pour une entreprise. Le site EVLE-Création est le site interne. Un exemple montre un parcours possible. Pour un site adapté à votre activité, appelez le 07 46 19 64 09.",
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
        <article className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-2">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-2 leading-tight">
              Questions fréquentes
            </h1>
            <p className="text-base text-gray-600 leading-7 mb-4">
              Les réponses utiles avant d’appeler ou de demander un devis.
            </p>

            <div className="space-y-3">
              {QUESTIONS.map((item) => (
                <section key={item.question} className="site-card">
                  <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                    <QuestionText text={item.question} />
                  </h2>
                  <p className="text-gray-600 leading-7">
                    <QuestionText text={item.reponse} />
                  </p>
                </section>
              ))}
            </div>

            <p className="mt-5">
              <a href="/tarifs/" className="text-primary font-semibold underline">
                Voir le détail des tarifs
              </a>
            </p>
            <PageLinks current="/questions/" />
          </div>
        </article>
        <Contact compact showDiagnostic={false} showCallback={false} />
      </main>
      <Footer />
    </div>
  );
};

export default QuestionsPage;
