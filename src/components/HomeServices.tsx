import React from "react";

const BLOCS = [
  {
    titre: "création de site internet",
    texte:
      "Un site clair pour présenter l’activité, les services et la zone, puis faciliter l’appel ou la demande de devis.",
    href: "/creation",
    heading: "h2" as const,
  },
  {
    titre: "création de site web",
    texte:
      "Un site lisible sur ordinateur, tablette et mobile, pensé pour les appels et les demandes de devis.",
    href: "/creation",
    heading: "h2" as const,
  },
  {
    titre: "création de site vitrine",
    texte:
      "Les services et les informations essentielles restent visibles pour encourager l’appel ou le devis.",
    href: "/creation",
    heading: "h2" as const,
  },
  {
    titre: "Boutique en ligne",
    texte:
      "Un catalogue lisible jusqu’à la commande ou au devis, pensé pour le téléphone.",
    href: "/ecommerce",
    heading: "h3" as const,
  },
  {
    titre: "Reprise de site",
    texte:
      "Un site déjà en ligne est relu pour les appels, le mobile, le formulaire, le HTTPS et les accès. Le détail est sur la page Reprise.",
    href: "/reprise",
    heading: "h3" as const,
  },
  {
    titre: "Maintenance et diagnostic",
    texte:
      "Le site reste suivi après la mise en ligne. Un diagnostic ciblé montre d’abord ce qui bloque les appels.",
    href: "/maintenance",
    heading: "h3" as const,
  },
];

const LIENS = [
  { href: "/creation", label: "Création de sites" },
  { href: "/reprise", label: "Reprise de site" },
  { href: "/maintenance", label: "Maintenance" },
  { href: "/securite", label: "Diagnostic ciblé" },
  { href: "/ecommerce", label: "Boutique en ligne" },
  { href: "/formation", label: "Formation" },
  { href: "/creation-de-site-internet-pour-artisans", label: "Création de site internet pour artisans" },
  { href: "/creation-de-site-internet-pour-commercants", label: "Création de site internet pour commerçants" },
  { href: "/creation-de-site-internet-pour-formateurs", label: "Création de site internet pour formateurs" },
];

const HomeServices: React.FC = () => {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-28 py-10 sm:py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-4">
          Services
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mb-10">
          Création, reprise et maintenance, pour un site lisible sur ordinateur, tablette et mobile.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {BLOCS.map((bloc) => (
            <article key={bloc.titre} className="bg-[#f7f7f8] rounded-3xl p-6">
              {bloc.heading === "h2" ? (
                <h2 className="text-xl font-heading font-bold text-secondary mb-3">{bloc.titre}</h2>
              ) : (
                <h3 className="text-xl font-heading font-bold text-secondary mb-3">{bloc.titre}</h3>
              )}
              <p className="text-gray-700 leading-relaxed mb-4">{bloc.texte}</p>
              <a href={bloc.href} className="text-primary font-semibold">
                Voir cette prestation
              </a>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {LIENS.map((lien) => (
            <a key={lien.href} href={lien.href} className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              {lien.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
