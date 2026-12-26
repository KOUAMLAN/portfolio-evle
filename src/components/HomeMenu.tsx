import React from "react";

const LIENS = [
  { href: "#services", label: "Ce que je propose" },
  { href: "#pour-qui", label: "À qui je m’adresse" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#avis", label: "Avis clients" },
  { href: "#video", label: "Vidéo" },
  { href: "/tarifs/", label: "Tarifs" },
  { href: "/questions/", label: "Questions" },
  { href: "#contact", label: "Contact" },
];

const HomeMenu: React.FC = () => {
  return (
    <nav
      id="menu-sections"
      aria-label="Sections importantes"
      className="scroll-mt-28 border-y border-gray-100 bg-[#f7f7f8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <p className="text-sm font-semibold text-secondary mb-2 text-center">
          Aller directement à
        </p>
        <ul className="pair-grid">
          {LIENS.map((lien) => (
            <li key={lien.href}>
              <a
                href={lien.href}
                className="btn-anim inline-flex items-center justify-center w-full px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-semibold text-sm hover:border-primary hover:text-primary"
              >
                {lien.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default HomeMenu;
