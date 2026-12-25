import React from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";

const CREATIONS = [
  {
    titre: "création de site internet",
    texte: "Métier, services et zone, puis le moyen d’être contacté.",
    href: "/creation/",
    lien: "Voir la création de site internet",
  },
  {
    titre: "Boutique en ligne",
    texte: "Fiches, catalogue, puis commande ou devis.",
    href: "/ecommerce/",
    lien: "Voir la boutique en ligne",
  },
  {
    titre: "création de site vitrine",
    texte: "À partir de 500 € TTC. Les tarifs séparent chaque offre.",
    href: "/tarifs/",
    lien: "Voir les tarifs du site vitrine",
  },
  {
    titre: "Reprise de site",
    texte: "Débloquer les appels, le mobile et le formulaire.",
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

const PUBLICS = [
  { titre: "Artisans", href: "/creation-de-site-internet-pour-artisans/" },
  { titre: "Commerçants", href: "/site-internet-commercant/" },
  { titre: "Formateurs", href: "/creation-de-site-internet-pour-formateurs/" },
  { titre: "Petites entreprises", href: "/creation/" },
];

const HomeServices: React.FC = () => {
  return (
    <>
      <section id="services" aria-labelledby="services-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="services-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
            Ce que je propose
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-4">
            EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes.
          </p>
          <div className="card-grid mb-4">
            {CREATIONS.map((bloc) => (
              <article key={bloc.titre} className="site-card text-center">
                <h3
                  id={bloc.titre === "création de site internet" ? "creation-internet-title" : undefined}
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

      <section id="pour-qui" aria-labelledby="pour-qui-title" className="scroll-mt-28 py-4 bg-[#f7f7f8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="pour-qui-title" className="text-2xl font-heading font-extrabold text-secondary text-center mb-4">
            À qui je m’adresse
          </h2>
          <ul className="pair-grid">
            {PUBLICS.map((publicCible) => (
              <li key={publicCible.titre}>
                <a
                  href={publicCible.href}
                  className="btn-anim inline-flex items-center justify-center w-full px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
                >
                  {publicCible.titre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default HomeServices;
