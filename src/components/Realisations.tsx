import React from "react";
import ResponsivePhoto from "./ResponsivePhoto";

const ITEMS = [
  {
    id: "nettoyage",
    label: "Site livré",
    titre: "Entreprise de nettoyage",
    texte:
      "Métier : nettoyage. Le site présente l’activité, les services et la zone, avec un téléphone cliquable et un formulaire de devis, sur ordinateur, tablette et mobile.",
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
      "Ce site présente les services et les tarifs, puis permet d’appeler ou de demander un devis. C’est le site d’EVLE-Création.",
    image: "realisation-evle",
    imageAlt: "Capture de l’accueil du site EVLE-Création",
    href: "/",
    lien: "Ouvrir le site EVLE-Création",
  },
  {
    id: "artisan-rive",
    label: "Démonstration · Artisan",
    titre: "Artisan Rive",
    texte: "Exemple de site : le visiteur dit son besoin, voit le travail, puis appelle ou prépare un devis.",
    image: "carte-artisan-reel",
    imageAlt: "Plombier en intervention sous un évier",
    href: "/demos/metiers/artisan/index.html",
    lien: "Ouvrir Artisan Rive",
  },
  {
    id: "imprimerie-ligne",
    label: "Démonstration · Commerçant",
    titre: "Imprimerie Ligne",
    texte: "Exemple de site : le client configure l’impression, puis appelle pour le devis.",
    image: "carte-commercant-reel",
    imageAlt: "Comptoir d’une imprimerie",
    href: "/demos/metiers/commercant/index.html",
    lien: "Ouvrir Imprimerie Ligne",
  },
  {
    id: "catalogue-habitat",
    label: "Démonstration · Catalogue",
    titre: "Catalogue Habitat",
    texte: "Exemple de site : le visiteur filtre les fiches, compare deux choix, puis appelle.",
    image: "carte-catalogue-reel",
    imageAlt: "Intérieur meublé présenté au catalogue",
    href: "/demos/metiers/catalogue/index.html",
    lien: "Ouvrir Catalogue Habitat",
  },
];

const Realisations: React.FC = () => {
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="scroll-mt-28 py-6 sm:py-8 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="realisations-title"
          className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3"
        >
          Réalisations
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-5">
          Un site livré pour une entreprise de nettoyage, le site EVLE-Création, puis trois
          démonstrations. Ces exemples montrent le type de site qui peut être réalisé.
        </p>

        <div className="realisation-grid mb-5">
          {ITEMS.map((item) => (
            <article key={item.id} className="site-card site-card-media">
              <ResponsivePhoto
                name={item.image}
                alt={item.imageAlt}
                className="site-card-photo"
                sizes="(min-width: 768px) 16rem, min(100vw - 2rem, 21rem)"
                width={800}
                height={450}
                priority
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

        <div className="flex justify-center">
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
