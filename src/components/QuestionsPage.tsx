import React, { useEffect } from "react";
import { QuestionText } from "../keepQuestionMark";
import { PERSONAL_INFO } from "../personal";
import Contact from "./Contact";
import Footer from "./Footer";
import PagePhoto from "./PagePhoto";

const QUESTIONS = [
  {
    question: "Quels types de sites conçoit EVLE-Création ?",
    reponse:
      "Sites vitrines, boutiques en ligne, reprises de sites et sites de formation, y compris les plateformes de formation.",
  },
  {
    question: "Que propose EVLE-Création ?",
    reponse: "Sites vitrines, boutiques, reprise, maintenance, référencement, diagnostic et formation.",
  },
  {
    question: "À qui s’adresse ce travail ?",
    reponse: "Artisans, commerçants, formateurs et petites entreprises.",
  },
  {
    question: "Combien coûte un site ?",
    reponse:
      "Prix TTC. Vitrine, y compris site formateur : à partir de 500 € TTC. Boutique : à partir de 1 200 € TTC. Plateforme de formation : à partir de 1 290 € TTC. Reprise : 250 € TTC. Diagnostic : 150 € TTC. Maintenance : à partir de 49 € TTC / mois.",
  },
  {
    question: "Quelle est la différence entre un site livré et une démonstration ?",
    reponse:
      "Un site livré est une réalisation pour une entreprise. Une démonstration montre un parcours possible. Le site EVLE-Création est le site public de cette activité.",
  },
  {
    question: "Comment vous contacter ?",
    reponse: "EVLE-Création, téléphone 07 46 19 64 09, e-mail williams@evle-dev.fr, site evle-dev.fr, horaires : ouvert 24h/24 tous les jours, fiche Google https://maps.google.com/maps?cid=7825251210524493275, ou formulaire de devis.",
  },
  {
    question: "Où lire les avis clients ?",
    reponse:
      "Les 3 avis Google, note 5,0, se lisent sur la page Avis clients et sur la fiche Google Evle-Créations.",
  },
  {
    question: "Quel est le délai ?",
    reponse: "Le délai est indiqué dans le devis, après réception des textes, des photos et des accès.",
  },
  {
    question: "L’hébergement est-il inclus ?",
    reponse:
      "L’hébergement et le nom de domaine ne sont pas inclus dans les prix affichés, sauf s’ils figurent au devis. Aucun tarif d’hébergement n’est publié sur ce site.",
  },
  {
    question: "Le site fonctionne-t-il sur téléphone ?",
    reponse: "Oui. Ordinateur, tablette et mobile, avec le numéro cliquable.",
  },
  {
    question: "Travaillez-vous seulement à La Charité-sur-Loire ?",
    reponse: "Basé à La Charité-sur-Loire. J’interviens aussi à Nevers, Cosne-Cours-sur-Loire, Pouilly-sur-Loire et dans le reste de la Nièvre. Le travail peut aussi se faire à distance.",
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
              Avant d’appeler ou de demander un devis.
            </p>
            <PagePhoto path="/questions" />

            <div className="space-y-3">
              {QUESTIONS.map((item) => (
                <section key={item.question} className="site-card">
                  <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                    <QuestionText text={item.question} />
                  </h2>
                  <p className="text-gray-600 leading-7">
                    <QuestionText text={item.reponse} />
                    {item.question === "Travaillez-vous seulement à La Charité-sur-Loire ?" ? (
                      <>
                        {" "}
                        <a href="/creation-de-site-internet-la-charite-sur-loire/" className="text-primary font-semibold underline">
                          Création de site internet dans la Nièvre
                        </a>
                      </>
                    ) : null}
                    {item.question === "Où lire les avis clients ?" ? (
                      <>
                        {" "}
                        <a href="/avis/" className="text-primary font-semibold underline">
                          Avis clients
                        </a>
                        {" · "}
                        <a href={PERSONAL_INFO.googleReviews} className="text-primary font-semibold underline">
                          Lire les avis sur Google
                        </a>
                      </>
                    ) : null}
                  </p>
                </section>
              ))}
            </div>

            <p className="mt-5">
              <a href="/tarifs/" className="text-primary font-semibold underline">
                Voir le détail des tarifs
              </a>
              {" · "}
              <a href="/avis/" className="text-primary font-semibold underline">
                Avis clients et coordonnées
              </a>
            </p>
          </div>
        </article>
        <Contact compact showDevis showDiagnostic={false} showCallback={false} showDetails={false} />
      </main>
      <Footer />
    </div>
  );
};

export default QuestionsPage;
