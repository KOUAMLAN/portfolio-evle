import React from "react";
import { PERSONAL_INFO } from "../personal";

const About: React.FC = () => {
  return (
    <section id="qui-suis-je" aria-labelledby="qui-suis-je-title" className="scroll-mt-28 py-4 sm:py-8 bg-[#f7f7f8]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="qui-suis-je-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-3">
          Qui suis-je ?
        </h2>
        <div className="site-card about-card about-card-with-photo">
          <img
            className="about-portrait"
            src="/image/williams-evle.webp"
            alt="Portrait de Kouamlan Evle, EVLE-Création"
            width={363}
            height={363}
            loading="lazy"
            decoding="async"
          />
          <div className="about-copy">
          <p className="text-gray-700 leading-relaxed mb-2">
            Je suis {PERSONAL_INFO.name}. J’exerce sous le nom EVLE-Création.
          </p>
          <p className="text-gray-700 leading-relaxed mb-2">
            Je conçois, reprends et suis des sites pour les artisans, commerçants, TPE, PME et formateurs. Ma spécialité : un site clair, lisible sur téléphone, qui mène à l’appel ou au devis.
          </p>
          <p className="text-gray-700 leading-relaxed mb-2">
            Je commence par votre activité, vos clients et le moyen de vous joindre. Ensuite viennent les pages, les tarifs utiles et le formulaire. Le délai et le contenu exact sont fixés dans le devis.
          </p>
          <p className="text-gray-700 leading-relaxed mb-2">
            Basé à La Charité-sur-Loire. Travail possible à distance, en France.{" "}
            <a href="/creation-de-site-internet-la-charite-sur-loire/" className="text-primary font-semibold underline">
              Création de site internet dans la Nièvre
            </a>
          </p>
          <p className="text-gray-700 leading-relaxed mb-2">
            Horaires : {PERSONAL_INFO.hours}
          </p>
          <p className="text-gray-700 leading-relaxed">
            e-mail{" "}
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary font-semibold">
              {PERSONAL_INFO.email}
            </a>
            {" · "}
            site{" "}
            <a href="https://evle-dev.fr/" className="text-primary font-semibold">
              evle-dev.fr
            </a>
          </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
