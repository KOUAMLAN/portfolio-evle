import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Menu from "lucide-react/dist/esm/icons/menu";
import X from "lucide-react/dist/esm/icons/x";
import { PERSONAL_INFO } from "../personal";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const currentPath = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Création", href: "/creation" },
    { name: "Reprise", href: "/reprise" },
    { name: "Maintenance", href: "/maintenance" },
    { name: "Diagnostic", href: "/securite" },
    { name: "Boutique", href: "/ecommerce" },
    { name: "Formation", href: "/formation" },
    { name: "Réalisations", href: "/#realisations" },
    { name: "Devis", href: "#devis" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-2 sm:py-3"
          : "bg-white/80 backdrop-blur-sm py-3 sm:py-4"
      }`}
    >
      <nav className="w-full px-3 sm:px-5 lg:px-6 box-border" aria-label="Navigation principale">
        <div className="flex justify-between items-center gap-2 min-w-0">
          <a
            href="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
            aria-label="EC, retour à l'accueil"
          >
            <span
              className="
                w-9
                h-9
                sm:w-10
                sm:h-10
                shrink-0
                rounded-lg
                bg-primary
                text-white
                font-heading
                font-extrabold
                text-sm
                sm:text-base
                flex
                items-center
                justify-center
                shadow-md
              "
            >
              EC
            </span>
          </a>

          <div className="flex items-center shrink-0 gap-2">
            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-anim btn-call inline-flex items-center justify-center px-3 sm:px-4 py-2 rounded-full text-white bg-secondary font-semibold text-xs sm:text-sm whitespace-nowrap"
            >
              {PERSONAL_INFO.phone}
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="menu-modale"
              className="
                text-secondary
                hover:text-primary
                p-2
                min-w-[44px]
                min-h-[44px]
                flex
                items-center
                justify-center
                rounded-lg
                border
                border-gray-200
                bg-white
              "
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isOpen
        ? createPortal(
            <div
              className="fixed inset-0 z-[70] flex justify-end"
              role="presentation"
            >
              <button
                type="button"
                className="absolute inset-0 bg-black/40"
                aria-label="Fermer le menu"
                onClick={() => setIsOpen(false)}
              />
              <div
                id="menu-modale"
                role="dialog"
                aria-modal="true"
                aria-label="Menu de navigation"
                className="relative z-[71] h-full w-[min(22rem,88vw)] bg-white shadow-2xl flex flex-col"
              >
                <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
                  <p className="font-heading font-bold text-secondary">Menu</p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-secondary hover:text-primary"
                    aria-label="Fermer le menu"
                  >
                    <X size={24} />
                  </button>
                </div>
                <div className="px-3 py-3 space-y-1 flex flex-col overflow-y-auto">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      aria-current={link.href === currentPath ? "page" : undefined}
                      onClick={() => setIsOpen(false)}
                      className="
                        block
                        px-4
                        py-3
                        text-secondary
                        hover:text-primary
                        hover:bg-gray-50
                        rounded-lg
                        text-base
                        font-medium
                        min-h-[44px]
                      "
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </header>
  );
};

export default Navbar;
