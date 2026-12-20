import React from "react";

const BLOCS = [
  {
    titre: "création de site internet",
    texte:
      "La création de site internet vous aide à présenter votre commerce, attirer des clients et faciliter la prise de contact.",
    href: "/creation",
  },
  {
    titre: "création de site web",
    texte:
      "La création de site web s’adapte à vos objectifs, avec une navigation claire sur ordinateur, tablette et mobile.",
    href: "/creation",
  },
  {
    titre: "création de site vitrine",
    texte:
      "La création de site vitrine met en valeur vos services et vos informations essentielles pour encourager les appels et les demandes de devis.",
    href: "/creation",
  },
  {
    titre: "création de site e-commerce",
    texte:
      "Développez vos ventes en ligne avec une boutique pensée pour vos produits et vos clients.",
    href: "/ecommerce",
  },
];

const LIENS = [
  { href: "/creation", label: "Création de sites" },
  { href: "/reprise", label: "Reprise de site" },
  { href: "/maintenance", label: "Maintenance" },
  { href: "/securite", label: "Diagnostic ciblé" },
  { href: "/ecommerce", label: "création de site e-commerce" },
  { href: "/site-internet-artisan", label: "site internet artisan" },
  { href: "/refonte-de-site-internet", label: "refonte de site internet" },
  { href: "/formation", label: "Formation" },
  { href: "/webdesigner", label: "Webdesigner" },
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
              <h3 className="text-xl font-heading font-bold text-secondary mb-3">{bloc.titre}</h3>
              <p className="text-gray-700 leading-relaxed mb-4">{bloc.texte}</p>
              <a href={bloc.href} className="text-primary font-semibold">
                Voir cette prestation
              </a>
            </article>
          ))}
        </div>

        <ul className="max-w-3xl mx-auto text-gray-700 space-y-2 mb-10">
          <li>Création de sites vitrines et de boutiques en ligne.</li>
          <li>Reprise, réparation et sécurisation de sites.</li>
          <li>Optimisation mobile et référencement naturel SEO.</li>
          <li>Maintenance, sauvegardes et mises à jour.</li>
          <li>Diagnostic pour repérer les obstacles aux appels et aux ventes.</li>
        </ul>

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
