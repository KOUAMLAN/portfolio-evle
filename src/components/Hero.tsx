import React, { useLayoutEffect, useRef } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Atom from "lucide-react/dist/esm/icons/atom";
import { PERSONAL_INFO, POSITIONING } from "../personal";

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
      created.src = "/image/hero-lcp.jpg?v=5";
      created.alt = "Site EVLE-Création affiché sur ordinateur et téléphone, avec un bouton violet pour contacter";
      created.width = 800;
      created.height = 450;
      img = created;
    }
    img.className =
      "relative w-full h-full object-contain object-center rounded-3xl border-4 border-white shadow-2xl z-10 bg-[#f7f7f8]";
    frame.prepend(img);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[100dvh] flex items-center pt-20 bg-white relative overflow-hidden w-full max-w-[100vw]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 w-full box-border flex flex-col-reverse lg:flex-row items-center gap-8 sm:gap-12">


        <div className="lg:w-1/2 w-full min-w-0 text-center lg:text-left space-y-4 sm:space-y-6">


          <p className="text-base sm:text-lg font-semibold text-secondary">
            EVLE-Création
          </p>



          <h1 className="font-heading font-extrabold text-secondary leading-snug tracking-tight text-center lg:text-left break-words text-[1.25rem] sm:text-3xl lg:text-5xl">

            <span className="block">
              Plus d’appels, de devis et de ventes
            </span>


            <span className="block text-primary mt-2">
              grâce à un site adapté au mobile et à tous les écrans
            </span>

          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            {POSITIONING.draft}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center lg:justify-start">
            <a href="#devis" className="btn-anim inline-flex items-center justify-center px-6 py-4 rounded-full text-white bg-primary hover:bg-[#5b3ad6] shadow-md text-base font-bold whitespace-nowrap">
              Demander un devis
              <ArrowRight className="ml-2" size={18}/>
            </a>
            <a href="#audit" className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold whitespace-nowrap">
              Demander un diagnostic
            </a>
          </div>

          <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
            Création, reprise, sécurité et maintenance
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            {POSITIONING.means} Un beau site et un bon référencement ne suffisent pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients.
          </p>
          <p className="text-sm sm:text-base font-semibold text-secondary max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Site vitrine à partir de 500 € · Boutique à partir de 1 200 € · Reprise 250 € · Diagnostic ciblé 150 €
          </p>
          <p className="text-sm text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Chaque tarif indique ce qui est inclus et ce qui ne l’est pas. Appelez pour confirmer le périmètre avant de vous engager.
          </p>

          <ul className="text-sm sm:text-base text-gray-700 max-w-lg mx-auto lg:mx-0 space-y-1 text-left">
            <li>Création de sites vitrines et boutiques e-commerce.</li>
            <li>Développement de plateformes de formation en ligne.</li>
            <li>Diagnostic ciblé pour voir ce qui bloque les appels.</li>
            <li>Correction des erreurs et optimisation mobile.</li>
            <li>Référencement naturel SEO.</li>
            <li>Maintenance, sauvegardes et mises à jour.</li>
          </ul>

          <p className="text-base sm:text-lg font-semibold text-secondary max-w-lg mx-auto lg:mx-0 leading-relaxed bg-[#f3f0ff] rounded-2xl px-4 py-3">
            Vous avez déjà un site internet ? Je peux aussi le reprendre, le réparer, le sécuriser et le faire évoluer.
          </p>

          <p className="text-sm font-semibold text-secondary">
            Appelez le {PERSONAL_INFO.phone} maintenant. On parle de votre site tout de suite.
          </p>



          <div className="flex flex-wrap gap-3 pt-2 justify-center lg:justify-start">


            <a href="/creation" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Création de sites
            </a>


            <a href="/reprise" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Reprise de site
            </a>


            <a href="/maintenance" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Maintenance
            </a>


            <a href="/securite" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Diagnostic ciblé
            </a>


            <a href="/ecommerce" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              E-commerce
            </a>


            <a href="/formation" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Formation
            </a>


            <a href="#realisations" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
              Réalisations
            </a>


          </div>






          <div className="flex justify-center lg:justify-start gap-5 pt-2">

            {PERSONAL_INFO.socials.map((social)=>(
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-primary transition-colors p-2"
                aria-label={social.name}
              >
                <social.icon size={22}/>
              </a>
            ))}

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

          <div className="mt-4 flex flex-wrap justify-center gap-2 w-full max-w-[32rem]">
            <div className="bg-white px-3 py-2 rounded-xl shadow-md border border-blue-100 flex items-center gap-2">
              <div className="text-primary bg-[#f3f0ff] p-2 rounded-lg">
                <Atom size={18}/>
              </div>
              <span className="font-bold text-secondary text-xs sm:text-sm">
                Appels et devis
              </span>
            </div>
            <div className="bg-white px-3 py-2 rounded-xl shadow-md border border-green-100 flex items-center gap-2">
              <div className="text-green-600 bg-green-50 p-2 rounded-lg">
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


    </section>
  );
};


export default Hero;