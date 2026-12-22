import React from "react";
import { PERSONAL_INFO } from "../personal";
import { QuestionText } from "../keepQuestionMark";
import ResponsivePhoto from "./ResponsivePhoto";

const DEMOS = [
  {
    id: "artisan-rive",
    titre: "Artisan Rive",
    metier: "Artisan",
    texte: "Exemple de site : le visiteur dit son besoin, voit le travail, puis appelle ou prépare un devis.",
    href: "/demos/metiers/artisan/index.html",
    image: "carte-artisan-reel",
    imageAlt: "Plombier en intervention sous un évier",
  },
  {
    id: "imprimerie-ligne",
    titre: "Imprimerie Ligne",
    metier: "Commerçant",
    texte: "Exemple de site : le client configure l’impression, puis appelle pour le devis.",
    href: "/demos/metiers/commercant/index.html",
    image: "carte-commercant-reel",
    imageAlt: "Comptoir d’une imprimerie",
  },
  {
    id: "catalogue-habitat",
    titre: "Catalogue Habitat",
    metier: "Catalogue",
    texte: "Exemple de site : le visiteur filtre les fiches, compare deux choix, puis appelle.",
    href: "/demos/metiers/catalogue/index.html",
    image: "carte-catalogue-reel",
    imageAlt: "Intérieur meublé présenté au catalogue",
  },
];

const Realisations: React.FC = () => {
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
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Un site déjà livré, le site EVLE-Création, puis des démonstrations. Ces exemples montrent
          le type de site qui peut être réalisé pour votre activité.
        </p>
        <div className="flex justify-center mb-6">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_16rem] gap-5 mb-8 items-start">
          <article className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <ResponsivePhoto
              name="carte-nettoyage-reel"
              alt="Professionnelle du nettoyage essuyant une table"
              className="w-full h-36 sm:h-auto sm:aspect-[16/9] object-cover"
              sizes="(min-width: 1024px) 42rem, calc(100vw - 2rem)"
              width={800}
              height={450}
              priority
            />
            <div className="p-5">
              <p className="text-sm font-semibold text-primary mb-1">Site livré</p>
              <h3 className="text-xl font-heading font-bold text-secondary mb-3">
                Entreprise de nettoyage
              </h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                Métier : nettoyage. Besoin de départ : présenter l’activité, les services et la zone,
                puis permettre d’appeler ou de demander un devis.
              </p>
              <p className="text-gray-700 leading-relaxed mb-2">
                Travail réalisé : site mis en ligne pour cette entreprise, avec les pages d’activité,
                un téléphone cliquable, un formulaire de devis, et un affichage ordinateur, tablette
                et mobile.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                L’adresse du site client n’est pas publiée ici.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
                >
                  Appeler le {PERSONAL_INFO.phone}
                </a>
                <a
                  href="#devis"
                  className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold whitespace-nowrap"
                >
                  Demander un devis
                </a>
              </div>
            </div>
          </article>

          <aside className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-primary mb-2">Parler du projet</p>
            <h3 className="text-xl font-heading font-bold text-secondary mb-3">
              Appeler pendant que vous regardez
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              <QuestionText text="Vous voulez le même type de site pour votre activité ? Appelez maintenant." />
            </p>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-anim btn-call inline-flex w-full items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
            >
              {PERSONAL_INFO.phone}
            </a>
          </aside>
        </div>

        <article className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm mb-8">
          <div className="grid md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
            <ResponsivePhoto
              name="realisation-evle"
              alt="Capture de l’accueil du site EVLE-Création"
              className="w-full h-36 md:h-full object-cover"
              sizes="(min-width: 768px) 18rem, calc(100vw - 2rem)"
              width={800}
              height={450}
            />
            <div className="p-5">
              <p className="text-sm font-semibold text-primary mb-1">Projet interne</p>
              <h3 className="text-xl font-heading font-bold text-secondary mb-3">
                Site EVLE-Création — projet interne
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Ce site présente les services et les tarifs, puis permet d’appeler ou de demander un
                devis. C’est le site d’EVLE-Création.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a href="/" className="text-primary font-semibold self-center">
                  Ouvrir le site EVLE-Création
                </a>
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
                >
                  Appeler le {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </article>

        <h3
          id="demonstrations-sites"
          className="text-2xl font-heading font-bold text-secondary text-center mb-2"
        >
          Démonstrations de sites
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-5">
          Ouvrez une démonstration, voyez le parcours, puis appelez pour un site adapté à votre
          activité. Ce ne sont pas des commandes clients livrées.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-5">
          {DEMOS.map((demo) => (
            <article key={demo.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
              <ResponsivePhoto
                name={demo.image}
                alt={demo.imageAlt}
                className="w-full h-32 object-cover"
                sizes="(min-width: 768px) 20rem, calc(100vw - 2rem)"
                width={800}
                height={450}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-primary mb-1">Démonstration · {demo.metier}</p>
                <h4 className="text-lg font-heading font-bold text-secondary mb-2">{demo.titre}</h4>
                <p className="text-gray-700 leading-relaxed mb-3">{demo.texte}</p>
                <div className="flex flex-col gap-2">
                  <a href={demo.href} className="text-primary font-semibold">
                    Ouvrir {demo.titre}
                  </a>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="btn-anim btn-call inline-flex items-center justify-center px-4 py-2.5 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
                  >
                    Appeler le {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold whitespace-nowrap"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
          <a
            href="/demos/index.html"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border border-primary text-primary font-semibold"
          >
            Voir tous les exemples
          </a>
        </div>
      </div>
    </section>
  );
};

export default Realisations;
