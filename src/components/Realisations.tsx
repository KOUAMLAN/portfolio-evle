import React from "react";
import { PERSONAL_INFO } from "../personal";
import ResponsivePhoto from "./ResponsivePhoto";

const ITEMS = [
  {
    id: "nettoyage",
    label: "Site livré",
    titre: "Entreprise de nettoyage",
    texte:
      "Site livré : activité, services, zone, téléphone et devis.",
    image: "carte-nettoyage-reel",
    imageAlt: "Professionnelle du nettoyage essuyant une table",
    href: "#devis",
    lien: "Demander un devis",
  },
  {
    id: "evle",
    label: "Projet interne",
    titre: "Site EVLE-Création",
    texte:
      "Services, tarifs, appel et devis sur ce site.",
    image: "realisation-evle",
    imageAlt: "Capture de l’accueil du site EVLE-Création",
    href: "/",
    lien: "Ouvrir le site EVLE-Création",
  },
  {
    id: "artisan-rive",
    label: "Exemple · Artisan",
    titre: "Artisan Rive",
    texte: "Exemple : besoin, travail, puis appel ou devis.",
    image: "carte-artisan-reel",
    imageAlt: "Plombier en intervention sous un évier",
    href: "/demos/metiers/artisan/index.html",
    lien: "Ouvrir Artisan Rive",
  },
  {
    id: "imprimerie-ligne",
    label: "Exemple · Commerçant",
    titre: "Imprimerie Ligne",
    texte: "Exemple : configurer l’impression, puis appeler.",
    image: "carte-commercant-reel",
    imageAlt: "Comptoir d’une imprimerie",
    href: "/demos/metiers/commercant/index.html",
    lien: "Ouvrir Imprimerie Ligne",
  },
  {
    id: "catalogue-habitat",
    label: "Exemple · Catalogue",
    titre: "Catalogue Habitat",
    texte: "Exemple : filtrer les fiches, comparer, puis appeler.",
    image: "carte-catalogue-reel",
    imageAlt: "Intérieur meublé présenté au catalogue",
    href: "/demos/metiers/catalogue/index.html",
    lien: "Ouvrir Catalogue Habitat",
  },
  {
    id: "restaurant-exemple",
    label: "Exemple · Restaurant",
    titre: "Exemple restaurant",
    texte: "Exemple : carte, horaires, puis appel ou réservation.",
    image: "carte-restaurant-reel",
    imageAlt: "Assiette de poisson, lentilles et verre de vin sur une table de restaurant",
    href: "/demos/metiers/restaurant/index.html",
    lien: "Ouvrir l’exemple restaurant",
  },
];

const Realisations: React.FC = () => {
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="scroll-mt-28 py-4 sm:py-8 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-3">
          Un site déjà livré pour une entreprise de nettoyage. Les autres cartes montrent le type de
          site possible pour votre activité. Pour en parler, appelez le {PERSONAL_INFO.phone}.
        </p>

        <div className="realisation-grid mb-3">
          {ITEMS.map((item) => (
            <article key={item.id} className="site-card site-card-media">
              <ResponsivePhoto
                name={item.image}
                alt={item.imageAlt}
                className="site-card-photo"
                sizes="(min-width: 768px) 16rem, calc(50vw - 1.25rem)"
                width={800}
                height={450}
                priority={false}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-primary mb-1">{item.label}</p>
                <h3 className="text-lg font-heading font-bold text-secondary mb-2">{item.titre}</h3>
                <p className="text-gray-700 leading-relaxed mb-3 text-sm">{item.texte}</p>
                <div className="site-card-actions">
                  <a href={item.href} className="text-primary font-semibold">
                    {item.lien}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary font-semibold"
          >
            Appeler le {PERSONAL_INFO.phone}
          </a>
          <a
            href="/demos/index.html"
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border border-primary text-primary font-semibold"
          >
            Voir tous les exemples
          </a>
        </div>
      </div>
    </section>
  );
};

export default Realisations;
