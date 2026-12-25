import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Footer: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <footer className="bg-[#1a1a1a] border-t border-black py-4 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="text-slate-200 text-sm">
            EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes.
            <p className="mt-2">
              {compact ? null : (
                <>
                  <a href="/tarifs/" className="underline hover:text-white">
                    Voir le détail des tarifs
                  </a>
                  {" · "}
                  <a href="/questions/" className="underline hover:text-white">
                    Questions fréquentes
                  </a>
                  {" · "}
                </>
              )}
              <button
                type="button"
                className="underline hover:text-white"
                onClick={() => window.dispatchEvent(new Event("evle-open-consent"))}
              >
                Cookies
              </button>
            </p>
          </div>
          
          <div className="text-center md:text-right space-y-2">
            <p className="text-slate-300 text-sm">
              <a href={PERSONAL_INFO.phoneHref} className="hover:text-white">
                {PERSONAL_INFO.phone}
              </a>
            </p>
            <p className="text-slate-300 text-sm">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white">
                {PERSONAL_INFO.email}
              </a>
            </p>
            <p className="text-slate-300 text-sm">
              <a href="https://evle-dev.fr/" className="hover:text-white">
                evle-dev.fr
              </a>
            </p>
            <p className="text-slate-300 text-sm">
              <a
                href={PERSONAL_INFO.googleMaps}
                className="hover:text-white underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir la fiche Google
              </a>
              {" · "}
              <a
                href={PERSONAL_INFO.googleMaps}
                className="hover:text-white underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir sur Google Maps
              </a>
            </p>
            <p className="text-slate-200 text-sm font-sans">
              © {new Date().getFullYear()}{" "}
              <a href="/" className="hover:text-primary font-semibold">EVLE-Création</a>
              . Tous droits réservés.
            </p>
          </div>
        </div>

        <div className="flex justify-center md:justify-end gap-4 pb-2 pt-3 border-t border-slate-800">
          {PERSONAL_INFO.socials.map((social, index) => (
            <a 
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg group"
              aria-label={`Visiter mon profil ${social.name}`}
            >
              <social.icon size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
