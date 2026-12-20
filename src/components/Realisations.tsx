import React, { useEffect } from "react";
import { REALISATIONS } from "../realisations";
import { playSiteMotion } from "../motion";

const CAS = [
  {
    id: "cas-nettoyage",
    titre: "Entreprise de nettoyage",
    statut: "Commande client",
    besoin: "Présenter l’activité, les services et la zone, puis recevoir des appels et des devis.",
    travail: "Site clair, téléphone cliquable, formulaire de devis, affichage ordinateur, tablette et mobile.",
    resultat: "Depuis la mise en ligne, le site lui a apporté des appels. L’adresse du site client n’est pas publiée ici.",
    capture: "/image/realisation-nettoyage.jpg",
    captureAlt: "Capture de l’exemple de site de nettoyage",
    lien: "/demos/metiers/nettoyage/index.html",
    lienLabel: "Ouvrir la démonstration de nettoyage",
  },
  {
    id: "cas-evle",
    titre: "Site EVLE-Création",
    statut: "Site réel en ligne",
    besoin: "Présenter les services et les tarifs, puis permettre d’appeler ou de demander un devis.",
    travail: "Site public evle-dev.fr, pages de services, téléphone visible et formulaire de devis.",
    resultat: "Le site est en ligne : les pages, le téléphone et le formulaire peuvent être ouverts.",
    capture: "/image/realisation-evle.jpg",
    captureAlt: "Capture de l’accueil du site EVLE-Création",
    lien: "/",
    lienLabel: "Ouvrir le site EVLE-Création",
  },
];

const ORDRE = ["artisan", "commerce", "restaurant", "formateur", "catalogue", "reprise", "photographe"];

const DEMOS = ORDRE.map((id) => REALISATIONS.find((item) => item.id === id)).filter(
  (item): item is (typeof REALISATIONS)[number] => Boolean(item)
);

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
      className="scroll-mt-28 py-8 sm:py-10 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-6">
          D’abord les travaux réels, puis des démonstrations pour les métiers visés. Une démonstration n’est pas une commande client.
        </p>

        <div className="grid md:grid-cols-2 gap-5 mb-8">
          {CAS.map((item) => (
            <article key={item.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              <img
                src={item.capture}
                alt={item.captureAlt}
                className="w-full aspect-[16/9] object-cover"
              />
              <div className="p-5">
                <p className="text-sm font-semibold text-primary mb-1">{item.statut}</p>
                <h3 className="text-xl font-heading font-bold text-secondary mb-3">{item.titre}</h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  <span className="font-semibold text-secondary">Besoin : </span>
                  {item.besoin}
                </p>
                <p className="text-gray-700 leading-relaxed mb-2">
                  <span className="font-semibold text-secondary">Réalisé : </span>
                  {item.travail}
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  <span className="font-semibold text-secondary">Résultat : </span>
                  {item.resultat}
                </p>
                <a href={item.lien} className="text-primary font-semibold">
                  {item.lienLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="text-2xl font-heading font-bold text-secondary text-center mb-2">
          Démonstrations de métier
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-5">
          Exemples de structure pour artisans, commerçants, restaurants, formateurs et TPE. Ce ne sont pas des sites clients livrés.
        </p>

        <p className="text-center mb-6">
          <a
            href="/demos/index.html"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold"
          >
            Ouvrir l’index des démonstrations
          </a>
        </p>

        <div className="grid md:grid-cols-2 gap-5">
          {DEMOS.map((item) => (
            <article
              key={item.id}
              className="carte-realisation bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex flex-col"
            >
              {item.demoHref ? (
                <a href={item.demoHref} className="carte-realisation-lien block">
                  {item.image ? (
                    <span className="carte-realisation-photo block overflow-hidden aspect-[16/9] bg-[#f7f7f8]">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </span>
                  ) : null}
                  <span className="block p-5">
                    <span className="block text-sm font-semibold text-primary mb-1">
                      Démonstration · {item.audience}
                    </span>
                    <span className="block text-xl font-heading font-bold text-secondary leading-snug mb-2">
                      {item.title}
                    </span>
                    <span className="block text-gray-700 leading-relaxed mb-2">
                      <span className="font-semibold text-secondary">Besoin : </span>
                      {item.paragraphs[0]}
                    </span>
                    <span className="block text-gray-700 leading-relaxed mb-3">
                      <span className="font-semibold text-secondary">Réalisé : </span>
                      {item.paragraphs[1]}
                    </span>
                    <span className="inline-flex text-primary font-semibold">
                      {item.demoLabel || "Ouvrir la démonstration"}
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
