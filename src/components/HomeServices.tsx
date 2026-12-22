import React from "react";

const CREATIONS = [
  {
    titre: "création de site internet",
    texte:
      "Un premier site pour une activité qui n’en a pas encore : pages utiles, zone, puis un moyen d’appeler ou de demander un devis.",
    href: "/creation",
  },
  {
    titre: "création de site web",
    texte:
      "Une lecture confortable sur ordinateur, tablette et téléphone, avec le contact accessible dès l’ouverture de la page.",
    href: "/creation",
  },
  {
    titre: "création de site vitrine",
    texte:
      "Les informations essentielles restent visibles, sans catalogue ni paiement en ligne, pour encourager l’appel ou le devis.",
    href: "/creation",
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
      <section id="services" aria-labelledby="creation-internet-title" className="scroll-mt-28 py-6 sm:py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pr-16 sm:pr-6">
          <div className="grid md:grid-cols-3 gap-3 mb-4">
            {CREATIONS.map((bloc) => (
              <article key={bloc.titre} className="bg-[#f7f7f8] rounded-2xl p-4 pr-16 sm:pr-4 text-center">
                <h2
                  id={bloc.titre === "création de site internet" ? "creation-internet-title" : undefined}
                  className="text-lg font-heading font-bold text-secondary mb-1"
                >
                  {bloc.titre}
                </h2>
                <p className="text-gray-700 leading-snug mb-2">{bloc.texte}</p>
                <a href={bloc.href} className="text-primary font-semibold">
                  Voir la création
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
