import React from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";

const CREATIONS = [
  {
    titre: "création de site internet",
    texte:
      "Le besoin de départ : une activité encore sans site doit être comprise dès la première visite. On commence par le métier, les services et la zone, puis le moyen d’être contacté.",
    href: "/creation",
    lien: "Voir la création de site internet",
  },
  {
    titre: "création de site web",
    texte:
      "Un site web peut aussi servir à vendre : fiches, catalogue, puis une demande de commande ou de devis. La lecture doit rester simple sur téléphone, jusqu’au dernier écran.",
    href: "/ecommerce",
    lien: "Voir la boutique en ligne",
  },
  {
    titre: "création de site vitrine",
    texte:
      "L’offre vitrine commence à 500 € TTC. Les tarifs séparent ce prix de départ, la boutique, la reprise et le diagnostic, pour savoir quoi demander avant le devis.",
    href: "/tarifs",
    lien: "Voir les tarifs du site vitrine",
  },
];

const SERVICES = [
  {
    titre: "Boutique en ligne",
    texte: "Un catalogue lisible jusqu’à la commande ou au devis, pensé pour le téléphone.",
    href: "/ecommerce",
  },
  {
    titre: "Reprise de site",
    texte: "Un site déjà en ligne est relu pour débloquer les appels, le mobile et le formulaire.",
    href: "/reprise",
  },
  {
    titre: "Maintenance et diagnostic",
    texte: "Le site reste suivi après la mise en ligne. Un diagnostic montre d’abord ce qui bloque les appels.",
    href: "/maintenance",
  },
];

const PUBLICS = [
  { titre: "Artisans", href: "/creation-de-site-internet-pour-artisans" },
  { titre: "Commerçants", href: "/site-internet-commercant" },
  { titre: "Formateurs", href: "/creation-de-site-internet-pour-formateurs" },
  { titre: "Petites entreprises", href: "/creation" },
];

const HomeServices: React.FC = () => {
  return (
    <>
      <section id="services" aria-labelledby="services-title" className="scroll-mt-28 py-6 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="services-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
            Ce que je propose
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-6">
            Création, boutique, reprise et suivi. Le détail de chaque prestation est sur sa page.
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

          <div className="flex flex-wrap gap-2 justify-center">
            {SERVICES.map((service) => (
              <a
                key={service.titre}
                href={service.href}
                className="inline-flex items-center px-4 py-2 rounded-full border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
              >
                {service.titre}
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="pour-qui" aria-labelledby="pour-qui-title" className="scroll-mt-28 py-6 bg-[#f7f7f8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="pour-qui-title" className="text-2xl font-heading font-extrabold text-secondary text-center mb-4">
            À qui je m’adresse
          </h2>
          <ul className="flex flex-wrap gap-2 justify-center">
            {PUBLICS.map((publicCible) => (
              <li key={publicCible.titre}>
                <a
                  href={publicCible.href}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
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
