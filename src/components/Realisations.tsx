import React, { useEffect } from "react";
import { REALISATIONS } from "../realisations";
import { PERSONAL_INFO } from "../personal";
import { playSiteMotion } from "../motion";

const CAS = [
  {
    id: "cas-nettoyage",
    titre: "Entreprise de nettoyage",
    statut: "Commande client réelle",
    besoin: "Présenter l’activité, les services et la zone, puis recevoir des appels et des devis.",
    travail:
      "Site mis en ligne pour cette entreprise : pages d’activité, téléphone cliquable, formulaire de devis, affichage ordinateur, tablette et mobile.",
    resultat: "Depuis la mise en ligne, le site lui a apporté des appels.",
    capture: "/image/carte-nettoyage-reel.jpg",
    captureAlt: "Professionnelle du nettoyage essuyant une table",
    note: "L’adresse du site client n’est pas publiée ici.",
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
      className="scroll-mt-28 py-6 sm:py-8 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pr-16 sm:pr-6">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-6">
          Deux travaux réels. Une démonstration de métier n’est pas une commande client.
        </p>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_16rem] gap-5 mb-8 items-start">
          <div className="grid md:grid-cols-2 gap-5">
            {CAS.map((item) => (
              <article key={item.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                <img
                  src={item.capture}
                  alt={item.captureAlt}
                  className="w-full h-36 sm:h-auto sm:aspect-[16/9] object-cover"
                />
                <div className="p-5">
                  <p className="text-sm font-semibold text-primary mb-1">{item.statut}</p>
                  <h3 className="text-xl font-heading font-bold text-secondary mb-3">{item.titre}</h3>
                  <p className="text-gray-700 leading-relaxed mb-2">{item.besoin}</p>
                  <p className="text-gray-700 leading-relaxed mb-2">{item.travail}</p>
                  <p className="text-gray-700 leading-relaxed mb-3">{item.resultat}</p>
                  {item.note ? <p className="text-sm text-gray-500 mb-3">{item.note}</p> : null}
                  {item.lien ? (
                    <a href={item.lien} className="text-primary font-semibold">
                      {item.lienLabel}
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <aside className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-primary mb-2">Parler du projet</p>
            <h3 className="text-xl font-heading font-bold text-secondary mb-3">
              Appeler pendant que vous regardez
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ces deux travaux sont réels. Pour un site du même type, appelez maintenant.
            </p>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-anim btn-call inline-flex w-full items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
            >
              {PERSONAL_INFO.phone}
            </a>
          </aside>
        </div>

        <h3 className="text-2xl font-heading font-bold text-secondary text-center mb-2">
          Démonstrations de métier
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-5">
          Exemples pour artisans, commerçants, restaurants, formateurs et TPE. Ce ne sont pas des commandes clients.
        </p>

        <div className="flex flex-wrap gap-2 justify-center">
          <a
            href="/demos/index.html"
            className="px-4 py-2 rounded-full bg-white border border-primary text-primary font-semibold text-sm"
          >
            Toutes les démonstrations
          </a>
          {DEMOS.map((item) =>
            item.demoHref ? (
              <a
                key={item.id}
                href={item.demoHref}
                className="px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-semibold text-sm"
              >
                Démonstration {item.audience}
              </a>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
};

export default Realisations;
