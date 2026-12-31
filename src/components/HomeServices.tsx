import React from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";

const OFFRES = [
  {
    titre: "Site vitrine",
    prix: "À partir de 500 € TTC",
    texte: "Pages, téléphone et formulaire.",
    href: "/tarifs/",
    lien: "Voir les tarifs",
  },
  {
    titre: "Boutique en ligne",
    prix: "À partir de 1 200 € TTC",
    texte: "Catalogue, fiches, puis commande ou devis.",
    href: "/ecommerce/",
    lien: "Voir la boutique en ligne",
  },
  {
    titre: "Reprise de site",
    prix: "250 € TTC",
    texte: "Corrections qui bloquent les appels, le mobile et le formulaire.",
    href: "/reprise/",
    lien: "Voir la reprise de site",
  },
  {
    titre: "Maintenance",
    prix: "À partir de 49 € TTC / mois",
    texte: "Le site reste suivi après la mise en ligne.",
    href: "/maintenance/",
    lien: "Voir la maintenance",
  },
  {
    titre: "Diagnostic ciblé",
    prix: "150 € TTC",
    texte: "Voir d’abord ce qui bloque les appels.",
    href: "/securite/",
    lien: "Voir le diagnostic",
  },
  {
    titre: "Référencement",
    prix: "Tarif dans le devis",
    texte: "Des pages claires jusqu’à l’appel ou au devis.",
    href: "/referencement/",
    lien: "Voir le référencement",
  },
  {
    titre: "Plateforme de formation",
    prix: "À partir de 1 290 € TTC",
    texte: "Programmes, dates et inscription.",
    href: "/formation/",
    lien: "Voir la plateforme",
  },
];

const HomeServices: React.FC = () => {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
          Ce que je propose
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Prix TTC. Hébergement et nom de domaine hors prix, sauf devis. Délai fixé dans le devis. Le détail est sur la page Tarifs.
        </p>
        <div className="offer-grid">
          {OFFRES.map((offre) => (
            <article key={offre.titre} className="site-card offer-card">
              <h3 className="text-lg font-heading font-bold text-secondary mb-1">{offre.titre}</h3>
              <p className="offer-price">{offre.prix}</p>
              <p className="text-gray-700 leading-snug mb-3">{offre.texte}</p>
              <a href={offre.href} className="inline-flex items-center text-primary font-semibold">
                {offre.lien}
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
