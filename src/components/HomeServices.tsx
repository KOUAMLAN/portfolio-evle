import React from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";

const CREATIONS = [
  {
    titre: "Site vitrine",
    texte: "À partir de 500 € TTC. Pages de l’activité, téléphone cliquable et formulaire. Hébergement et nom de domaine hors prix, sauf devis. Délai fixé dans le devis.",
    href: "/tarifs/",
    lien: "Voir les tarifs",
  },
  {
    titre: "Boutique en ligne",
    texte: "À partir de 1 200 € TTC. Catalogue, fiches, puis commande ou devis. Paiement en ligne seulement s’il figure au devis. Hébergement hors prix, sauf devis.",
    href: "/ecommerce/",
    lien: "Voir la boutique en ligne",
  },
  {
    titre: "Reprise de site",
    texte: "250 € TTC. Corrections qui bloquent les appels, le mobile et le formulaire. Refonte complète hors de ce prix. Délai fixé dans le devis.",
    href: "/reprise/",
    lien: "Voir la reprise de site",
  },
];

const SERVICES = [
  {
    titre: "Maintenance",
    texte: "Le site reste suivi après la mise en ligne.",
    href: "/maintenance/",
  },
  {
    titre: "Diagnostic ciblé",
    texte: "Voir d’abord ce qui bloque les appels.",
    href: "/securite/",
  },
  {
    titre: "Référencement",
    texte: "Des pages claires jusqu’à l’appel ou au devis.",
    href: "/referencement/",
  },
  {
    titre: "Plateforme de formation",
    texte: "Programmes, dates et inscription.",
    href: "/formation/",
  },
];

const HomeServices: React.FC = () => {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
          Ce que je propose
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-3">
          Prix TTC. Aucun coût annuel ni tarif d’hébergement n’est publié ici. Le détail de chaque offre est sur la page Tarifs.
        </p>
        <div className="card-grid mb-4">
          {CREATIONS.map((bloc) => (
            <article key={bloc.titre} className="site-card text-center">
              <h3
                className="text-lg font-heading font-bold text-secondary mb-1"
              >
                {bloc.titre}
              </h3>
              <p className="text-gray-700 leading-snug mb-2">{bloc.texte}</p>
              <a href={bloc.href} className="inline-flex items-center justify-center text-primary font-semibold">
                {bloc.lien}
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="pair-grid">
          {SERVICES.map((service) => (
            <a
              key={service.titre}
              href={service.href}
              className="btn-anim inline-flex items-center justify-center px-4 py-2 rounded-full border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
            >
              {service.titre}
              <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
