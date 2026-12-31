import React from "react";

const LINKS = [
  { href: "/creation/", label: "Création de site internet" },
  { href: "/creation-de-site-internet-la-charite-sur-loire/", label: "Site dans la Nièvre" },
  { href: "/ecommerce/", label: "Boutique en ligne" },
  { href: "/reprise/", label: "Reprise de site" },
  { href: "/maintenance/", label: "Maintenance" },
  { href: "/securite/", label: "Diagnostic ciblé" },
  { href: "/referencement/", label: "Référencement" },
  { href: "/formation/", label: "Plateforme de formation" },
  { href: "/tarifs/", label: "Tarifs" },
  { href: "/creation-de-site-internet-pour-artisans/", label: "Site pour artisans" },
  { href: "/site-internet-commercant/", label: "Site pour commerçants" },
  { href: "/creation-de-site-internet-pour-formateurs/", label: "Site pour formateurs" },
  { href: "/questions/", label: "Questions fréquentes" },
];

const PageLinks: React.FC<{ current?: string }> = ({ current }) => {
  return (
    <nav aria-label="Pages du site" className="site-card mt-4">
      <h2 className="text-xl font-heading font-bold text-secondary mb-3">Pages du site</h2>
      <ul className="pair-grid">
        {LINKS.map((lien) => (
          <li key={lien.href}>
            {lien.href === current ? (
              <span className="inline-flex items-center justify-center w-full px-4 py-2 rounded-full bg-[#f7f7f8] border border-gray-200 text-secondary font-semibold text-sm">
                {lien.label}
              </span>
            ) : (
              <a
                href={lien.href}
                className="btn-anim inline-flex items-center justify-center w-full px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
              >
                {lien.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default PageLinks;
