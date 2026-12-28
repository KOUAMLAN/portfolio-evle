import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <footer className="site-footer bg-[#1a1a1a] border-t border-black text-white">
      <div className="site-footer-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <p className="site-footer-name">EVLE-Création</p>
            <nav className="site-footer-nav" aria-label="Liens du pied de page">
              {compact ? null : (
                <>
                  <a href="/tarifs/">Voir le détail des tarifs</a>
                  <a href="/avis/">Avis clients et coordonnées</a>
                  <a href="/questions/">Questions fréquentes</a>
                  <a href="/confidentialite/">Confidentialité</a>
                </>
              )}
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("evle-open-consent"))}
              >
                Cookies
              </button>
            </nav>
          </div>

          <div className="site-footer-contact">
            <p>
              <a href={PERSONAL_INFO.phoneHref}>{PERSONAL_INFO.phone}</a>
            </p>
            <p>
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
            </p>
            <p>
              <a href="https://evle-dev.fr/">evle-dev.fr</a>
            </p>
            <p className="site-footer-maps">
              <a
                href={PERSONAL_INFO.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir la fiche Google
              </a>
              <a
                href={PERSONAL_INFO.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir sur Google Maps
              </a>
            </p>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-copy">
            © {new Date().getFullYear()}{" "}
            <a href="/">EVLE-Création</a>
            . Tous droits réservés.
          </p>
          <div className="site-footer-socials">
            {PERSONAL_INFO.socials.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visiter mon profil ${social.name}`}
              >
                <social.icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
