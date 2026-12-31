import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Menu from "lucide-react/dist/esm/icons/menu";
import X from "lucide-react/dist/esm/icons/x";
import { PERSONAL_INFO } from "../personal";

const MOBILE_QUERY = "(max-width: 639px)";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(64);

  useEffect(() => {
    document.getElementById("static-mobile-nav")?.remove();
    const media = window.matchMedia(MOBILE_QUERY);
    const syncMobile = () => {
      setIsMobile(media.matches);
      if (!media.matches) setIsOpen(false);
    };
    syncMobile();
    media.addEventListener("change", syncMobile);
    return () => media.removeEventListener("change", syncMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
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
    if (!isOpen) return;
    const header = headerRef.current;
    if (header) setMenuTop(Math.round(header.getBoundingClientRect().bottom));
  }, [isOpen, scrolled]);

  const currentPath = window.location.pathname.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Services", href: "/#services" },
    { name: "Réalisations", href: "/#realisations" },
    { name: "Démonstrations", href: "/demos/index.html" },
    { name: "Tarifs", href: "/tarifs/" },
    { name: "Questions", href: "/questions/" },
    { name: "Contact", href: "/#contact" },
    {
      name: "Devis",
      href:
        currentPath === "/demos/page-de-commande"
          ? "#commander"
          : currentPath === "/"
            ? "#devis"
            : "/#devis",
    },
  ];

  return (
    <header
      ref={headerRef}
      className={`site-header fixed top-0 left-0 right-0 w-full z-50 py-3 sm:py-4 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 w-full box-border" aria-label="Navigation principale">
        <div className="flex justify-between items-center gap-2 min-w-0">
          <a
            href="/"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
            aria-label="EVLE-Création, logo EC"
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
            <span className="font-heading font-extrabold text-secondary text-sm sm:text-base whitespace-nowrap">
              EVLE-Création
            </span>
          </a>

          <div className="hidden sm:flex flex-wrap gap-x-3 lg:gap-x-5 gap-y-2 items-center justify-end min-w-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                aria-current={(link.href.replace(/\/$/, "") || "/") === currentPath ? "page" : undefined}
                className="
                  text-secondary
                  hover:text-primary
                  font-medium
                  text-xs
                  lg:text-sm
                  uppercase
                  tracking-wide
                  transition-colors
                  whitespace-nowrap
                "
              >
                {link.name}
              </a>
            ))}
          </div>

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
              aria-controls="menu-deroulant"
              aria-haspopup="true"
              className="
                sm:hidden
                text-secondary
                hover:text-primary
                p-2
                min-w-[44px]
                min-h-[44px]
                flex
                items-center
                justify-center
                rounded-full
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

      {isOpen && isMobile
        ? createPortal(
            <div className="fixed inset-0 z-[70] sm:hidden" role="presentation">
              <button
                type="button"
                className="absolute inset-0 bg-black/30"
                aria-label="Fermer le menu"
                onClick={() => setIsOpen(false)}
              />
              <div
                id="menu-deroulant"
                role="menu"
                aria-label="Menu de navigation"
                className="absolute right-3 left-3 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                style={{ top: menuTop + 8 }}
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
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
                <div className="px-2 py-2 max-h-[min(70vh,28rem)] overflow-y-auto">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      role="menuitem"
                      aria-current={(link.href.replace(/\/$/, "") || "/") === currentPath ? "page" : undefined}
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
