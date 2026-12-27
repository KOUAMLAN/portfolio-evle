import React from "react";
import ResponsivePhoto from "./ResponsivePhoto";

const REALISATIONS = [
  {
    id: "nettoyage",
    label: "Site livré",
    titre: "Entreprise de nettoyage",
    texte:
      "Besoin : l’entreprise n’avait pas encore de site. Résultat livré : activité, services, zone, téléphone cliquable et formulaire de devis, sur ordinateur, tablette et mobile.",
    image: "carte-nettoyage-reel",
    imageAlt: "Professionnelle du nettoyage essuyant une table",
    href: "#devis",
    lien: "Demander un devis",
  },
  {
    id: "evle",
    label: "Site public",
    titre: "Site EVLE-Création",
    texte:
      "Besoin : présenter les offres et recevoir des appels et des devis. Résultat : pages, tarifs, téléphone et formulaire, vérifiables sur ce site.",
    image: "realisation-evle",
    imageAlt: "Capture de l’accueil du site EVLE-Création",
    href: "/tarifs/",
    lien: "Voir les tarifs de ce site",
  },
];

const EXEMPLES = [
  {
    id: "artisan-rive",
    label: "Démonstration · Artisan",
    titre: "Artisan Rive",
    texte: "Démonstration : besoin, travail, puis appel ou devis.",
    image: "carte-artisan-reel",
    imageAlt: "Plombier en intervention sous un évier",
    href: "/demos/metiers/artisan/index.html",
    lien: "Ouvrir la démonstration Artisan Rive",
  },
  {
    id: "imprimerie-ligne",
    label: "Démonstration · Commerçant",
    titre: "Imprimerie Ligne",
    texte: "Démonstration : configurer l’impression, puis appeler.",
    image: "carte-commercant-reel",
    imageAlt: "Comptoir d’une imprimerie",
    href: "/demos/metiers/commercant/index.html",
    lien: "Ouvrir la démonstration Imprimerie Ligne",
  },
  {
    id: "catalogue-habitat",
    label: "Démonstration · Catalogue",
    titre: "Catalogue Habitat",
    texte: "Démonstration : filtrer les fiches, comparer, puis appeler.",
    image: "carte-catalogue-reel",
    imageAlt: "Intérieur meublé présenté au catalogue",
    href: "/demos/metiers/catalogue/index.html",
    lien: "Ouvrir la démonstration Catalogue Habitat",
  },
  {
    id: "restaurant-exemple",
    label: "Démonstration · Restaurant",
    titre: "Démonstration restaurant",
    texte: "Démonstration : carte, horaires, puis appel ou réservation.",
    image: "carte-restaurant-reel",
    imageAlt: "Assiette de poisson, lentilles et verre de vin sur une table de restaurant",
    href: "/demos/metiers/restaurant/index.html",
    lien: "Ouvrir la démonstration restaurant",
  },
];

type Card = (typeof REALISATIONS)[number];

const CardGrid: React.FC<{ items: Card[]; proof?: boolean }> = ({ items, proof = false }) => (
  <div className={`realisation-grid mb-3${proof ? " realisation-grid-proof" : ""}`}>
    {items.map((item) => (
      <article key={item.id} className="site-card site-card-media">
        <ResponsivePhoto
          name={item.image}
          alt={item.imageAlt}
          className="site-card-photo"
          sizes={
            proof
              ? "(min-width: 768px) 28rem, calc(100vw - 2rem)"
              : "(min-width: 768px) 16rem, calc(50vw - 1.25rem)"
          }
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
);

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
          Voici un site professionnel livré pour une entreprise de nettoyage, ainsi que ce site EVLE-Création. Chaque carte présente le besoin de départ et le résultat obtenu.
        </p>

        <CardGrid items={REALISATIONS} proof />

        <h3
          id="exemples-title"
          className="text-2xl sm:text-3xl font-heading font-extrabold text-secondary text-center mb-3 mt-6"
        >
          Démonstrations
        </h3>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-3">
          Ces cartes sont des démonstrations. Ce ne sont pas des sites clients livrés.
        </p>

        <CardGrid items={EXEMPLES} />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/demos/index.html"
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full bg-white border border-primary text-primary font-semibold"
          >
            Voir toutes les démonstrations
          </a>
        </div>
      </div>
    </section>
  );
};

export default Realisations;
