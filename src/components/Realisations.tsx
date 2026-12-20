import React, { useEffect } from "react";
import { REALISATIONS } from "../realisations";
import { playSiteMotion } from "../motion";

const CAS = [
  {
    id: "cas-nettoyage",
    titre: "Entreprise de nettoyage",
    besoin:
      "L’entreprise n’avait pas encore de site. Elle devait présenter son activité, ses services et sa zone d’intervention, puis recevoir des appels et des demandes de devis.",
    travail:
      "Création d’un site clair, avec téléphone cliquable, formulaire de devis, et affichage sur ordinateur, tablette et smartphone.",
    resultat:
      "Depuis la mise en ligne, le site lui a apporté des appels. L’adresse du site client n’est pas publiée sur cette page. La démonstration ci-dessous montre le même type de pages : téléphone, devis et affichage mobile.",
    verifiable: "À vérifier ici : la démonstration de nettoyage, avec téléphone cliquable et formulaire de devis.",
    capture: "/image/realisation-nettoyage.jpg",
    captureAlt: "Capture de l’exemple de site de nettoyage",
    lien: "/demos/metiers/nettoyage/index.html",
    lienLabel: "Ouvrir la démonstration de nettoyage",
  },
  {
    id: "cas-evle",
    titre: "Site EVLE-Création",
    besoin:
      "Présenter la création, la reprise et les tarifs, puis permettre d’appeler ou de demander un devis.",
    travail:
      "Mise en ligne du site public evle-dev.fr, avec les pages de services, le téléphone visible et le formulaire de devis.",
    resultat:
      "Le site commercial d’EVLE-Création est en ligne. Chaque visiteur peut ouvrir les pages, appeler et envoyer une demande de devis.",
    verifiable: "À vérifier ici : ouvrez evle-dev.fr, les pages de services, le téléphone et le formulaire de devis.",
    capture: "/image/realisation-evle.jpg",
    captureAlt: "Capture de l’accueil du site EVLE-Création",
    lien: "/",
    lienLabel: "Ouvrir le site EVLE-Création",
  },
];

const DEMOS = REALISATIONS.filter((item) => item.id !== "nettoyage");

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
      className="scroll-mt-28 py-12 sm:py-16 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-4"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-10">
          Deux travaux réels sont détaillés ci-dessous, avec le besoin, le travail effectué et ce qui peut être vérifié. Les cartes suivantes sont des démonstrations de métier, pas des sites clients.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {CAS.map((item) => (
            <article key={item.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              <img
                src={item.capture}
                alt={item.captureAlt}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-6">
                <p className="text-sm font-semibold text-primary mb-2">Travail réel</p>
                <h3 className="text-2xl font-heading font-bold text-secondary mb-4">{item.titre}</h3>
                <p className="text-sm font-semibold text-secondary mb-1">Besoin du client</p>
                <p className="text-gray-700 leading-relaxed mb-3">{item.besoin}</p>
                <p className="text-sm font-semibold text-secondary mb-1">Travail effectué</p>
                <p className="text-gray-700 leading-relaxed mb-3">{item.travail}</p>
                <p className="text-sm font-semibold text-secondary mb-1">Résultat</p>
                <p className="text-gray-700 leading-relaxed mb-3">{item.resultat}</p>
                <p className="text-secondary font-semibold leading-relaxed mb-4">{item.verifiable}</p>
                <a href={item.lien} className="text-primary font-semibold">
                  {item.lienLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="text-2xl font-heading font-bold text-secondary text-center mb-3">
          Démonstrations de métier
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-8">
          Ces pages montrent une structure possible pour chaque métier. Elles ne sont pas des sites clients livrés.
        </p>

        <p className="text-center mb-10">
          <a
            href="/demos/index.html"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
          >
            Ouvrir l’index des démonstrations
          </a>
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {DEMOS.map((item) => (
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
                  <span className="block p-6">
                    <span className="block text-sm font-semibold text-primary mb-2">
                      Démonstration · {item.audience}
                    </span>
                    <span className="block text-2xl font-heading font-bold text-secondary leading-snug mb-3">
                      {item.title}
                    </span>
                    <span className="block text-gray-700 leading-relaxed">
                      {item.paragraphs[0]}
                    </span>
                    <span className="inline-flex mt-4 text-primary font-semibold">
                      {item.demoLabel || "Ouvrir le site"}
                    </span>
                  </span>
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Realisations;
