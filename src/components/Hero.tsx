import React, { useLayoutEffect, useRef } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Atom from "lucide-react/dist/esm/icons/atom";
import { PERSONAL_INFO } from "../personal";

const Hero: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    document.getElementById("lcp-copy")?.remove();
    let img = document.getElementById("lcp-hero");
    if (!(img instanceof HTMLImageElement)) {
      const created = document.createElement("img");
      created.id = "lcp-hero";
      created.src = "/image/hero-lcp-800.webp";
      created.srcset = "/image/hero-lcp-480.webp 480w, /image/hero-lcp-800.webp 800w, /image/hero-lcp-1024.webp 1024w";
      created.sizes = "(min-width: 1024px) 32rem, (min-width: 640px) 28rem, min(22rem, 90vw)";
      created.alt = "Artisan dans son atelier, au téléphone avec un client";
      created.width = 800;
      created.height = 450;
      created.fetchPriority = "high";
      img = created;
    }
    img.className =
      "relative w-full h-full object-cover object-center rounded-3xl border-4 border-white shadow-2xl z-10 bg-[#f7f7f8]";
    frame.prepend(img);
  }, []);

  return (
    <section
      id="hero"
      className="flex items-start pt-20 bg-white relative overflow-hidden w-full max-w-[100vw]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-12 w-full box-border">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-5 sm:gap-12">
          <div className="lg:w-1/2 w-full min-w-0 text-center lg:text-left space-y-3 sm:space-y-6">
            <p className="text-base sm:text-lg font-semibold text-secondary">
              EVLE-Création
            </p>

            <h1 className="font-heading font-extrabold text-secondary leading-snug tracking-tight text-center lg:text-left break-words text-[1.25rem] sm:text-3xl lg:text-5xl">
              Un site qui transforme vos visites en appels et en ventes
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Sites pour artisans, commerçants, petites entreprises et formateurs. Site vitrine à partir de 500 € TTC.
            </p>
            <p className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              EVLE-Création conçoit des sites internet vitrine et des boutiques en ligne pour les artisans, commerçants, petites entreprises et formateurs. J’interviens aussi pour la reprise et la refonte de sites, la maintenance, le référencement et les diagnostics ciblés de sécurité. Chaque site est pensé pour le mobile et pour faciliter les appels, les demandes de devis, les inscriptions ou les ventes.
            </p>
            <p className="text-sm sm:text-base text-gray-700 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Téléphone{" "}
              <a href={PERSONAL_INFO.phoneHref} className="text-primary font-semibold">
                {PERSONAL_INFO.phone}
              </a>
              {" · "}
              e-mail{" "}
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary font-semibold">
                {PERSONAL_INFO.email}
              </a>
              {" · "}
              <a href="https://evle-dev.fr/" className="text-primary font-semibold">
                evle-dev.fr
              </a>
              {" · "}
              <a
                href={PERSONAL_INFO.googleMaps}
                className="text-primary font-semibold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir sur Google Maps
              </a>
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center lg:justify-start">
              <a href="#devis" className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold whitespace-nowrap">
                Demander un devis
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true"/>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 w-full flex flex-col items-center relative py-4 sm:py-8 lg:py-0">
            <div
              ref={frameRef}
              className="
                hero-frame
                relative
                w-full
                max-w-[20rem]
                min-[360px]:max-w-[22rem]
                sm:max-w-[28rem]
                md:max-w-[32rem]
                aspect-[16/9]
                mx-auto
              "
            >
            </div>

            <div className="mt-4 hidden sm:flex flex-wrap justify-center gap-2 w-full max-w-[32rem]">
              <div className="bg-white px-3 py-2 rounded-xl shadow-md border border-blue-100 flex items-center gap-2">
                <div className="text-primary bg-[#f3f0ff] p-2 rounded-lg">
                  <Atom size={18}/>
                </div>
                <span className="font-bold text-secondary text-xs sm:text-sm">
                  Appels et devis
                </span>
              </div>
              <div className="bg-white px-3 py-2 rounded-xl shadow-md border border-green-100 flex items-center gap-2">
                <div className="text-green-800 bg-green-50 p-2 rounded-lg">
                  <span className="font-bold">Aa</span>
                </div>
                <span className="font-bold text-secondary text-xs sm:text-sm">
                  Site vitrine
                </span>
              </div>
              <div className="bg-white px-3 py-2 rounded-xl shadow-md border border-gray-100 flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <Atom size={18}/>
                </div>
                <span className="font-bold text-secondary text-xs sm:text-sm">
                  Ordinateur, tablette, mobile
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
