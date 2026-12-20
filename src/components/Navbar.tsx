import React, { useState, useEffect } from "react";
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

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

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
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-2 sm:py-3"
          : "bg-white/80 backdrop-blur-sm py-3 sm:py-5"
      }`}
    >

      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full box-border" aria-label="Navigation principale">

        <div className="flex justify-between items-center gap-2 min-w-0">


          {/* LOGO EC CONSERVÉ */}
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


            {/* Evle.dev SUPPRIMÉ */}

          </a>



          {/* MENU DESKTOP */}
          <div className="hidden lg:flex flex-wrap gap-x-5 gap-y-2 items-center justify-end">

            {navLinks.map((link) => (

              <a
                key={link.name}
                href={link.href}
                aria-current={link.href === currentPath ? "page" : undefined}
                className="
                  text-secondary
                  hover:text-primary
                  font-medium
                  text-sm
                  uppercase
                  tracking-wide
                  transition-colors
                "
              >
                {link.name}
              </a>

            ))}

          </div>

          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim btn-call hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full text-white bg-secondary font-semibold text-sm whitespace-nowrap"
          >
            {PERSONAL_INFO.phone}
          </a>

          {/* MENU MOBILE */}
          <div className="lg:hidden flex items-center shrink-0 gap-2">
            {currentPath !== "/" ? (
              <a
                href="/"
                className="inline-flex items-center justify-center px-3 py-2 rounded-full text-secondary bg-white border border-secondary font-semibold text-xs whitespace-nowrap"
              >
                Accueil
              </a>
            ) : null}
            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-call sm:hidden inline-flex items-center justify-center px-3 py-2 rounded-full text-white bg-secondary font-semibold text-xs whitespace-nowrap"
            >
              Appeler
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="menu-mobile"
              className="
                text-secondary
                hover:text-primary
                p-2
                min-w-[44px]
                min-h-[44px]
                flex
                items-center
                justify-center
              "
              aria-label={
                isOpen
                  ? "Fermer le menu"
                  : "Ouvrir le menu"
              }
            >

              {isOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}

            </button>

          </div>


        </div>

      </nav>



      {isOpen && (

        <div
          id="menu-mobile"
          className="
            lg:hidden
            bg-white
            border-t
            border-gray-100
            absolute
            w-full
            shadow-lg
          "
        >

          <div
            className="
              px-3
              py-3
              space-y-1
              flex
              flex-col
            "
          >

            {navLinks.map((link) => (

              <a
                key={link.name}
                href={link.href}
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

      )}

    </header>
  );
};


export default Navbar;