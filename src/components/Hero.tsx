import React, { useLayoutEffect, useRef } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Atom from "lucide-react/dist/esm/icons/atom";
import Phone from "lucide-react/dist/esm/icons/phone";
import { PERSONAL_INFO } from "../personal";

const Hero: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const img = document.getElementById("lcp-hero");
    if (!frame || !(img instanceof HTMLImageElement)) return;
    img.className =
      "relative w-full h-full object-cover rounded-3xl border-4 border-white shadow-2xl z-10";
    frame.prepend(img);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[100dvh] flex items-center pt-20 bg-white relative overflow-hidden w-full max-w-[100vw]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-16 w-full box-border flex flex-col-reverse md:flex-row items-center gap-14 sm:gap-16 lg:gap-24">


        <div className="md:w-1/2 w-full min-w-0 text-center md:text-left space-y-4 sm:space-y-6">


          <p className="text-base sm:text-lg font-semibold text-secondary">
            EVLE-Création accompagne les TPE, PME, artisans, commerçants et formateurs.
          </p>



          <h1 className="font-heading font-extrabold text-secondary leading-snug tracking-tight text-center md:text-left break-words text-[1.3rem] sm:text-3xl md:text-5xl">

            <span className="block">
              EVLE-Création
            </span>


            <span className="block text-primary mt-2">
              Création, sécurité et maintenance de plateformes web
            </span>

          </h1>




          <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
            Votre partenaire numérique pour les TPE, PME, commerçants, artisans et formateurs
          </h2>



          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Nous créons, reprenons, sécurisons et entretenons vos sites Internet et plateformes professionnelles.
          </p>

          <ul className="text-sm sm:text-base text-gray-700 max-w-lg mx-auto md:mx-0 space-y-1 text-left">
            <li>Création de sites vitrines et boutiques e-commerce.</li>
            <li>Développement de plateformes de formation en ligne.</li>
            <li>Audit technique et sécurité informatique.</li>
            <li>Correction des erreurs et optimisation mobile.</li>
            <li>Référencement naturel SEO.</li>
            <li>Maintenance, sauvegardes et mises à jour.</li>
          </ul>

          <p className="text-base sm:text-lg font-semibold text-secondary max-w-lg mx-auto md:mx-0 leading-relaxed bg-blue-50 rounded-2xl px-4 py-3">
            Vous avez déjà un site internet ? Je peux aussi le reprendre, le réparer, le sécuriser et le faire évoluer.
          </p>

          <p className="text-sm font-semibold text-secondary">
            EVLE-Création reprend, répare et sécurise votre site. Appelez le {PERSONAL_INFO.phone}.
          </p>



          <div className="flex flex-wrap gap-3 pt-2 justify-center md:justify-start">


            <a href="/creation" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              Création de sites
            </a>


            <a href="/reprise" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              Reprise de site
            </a>


            <a href="/maintenance" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              Maintenance
            </a>


            <a href="/securite" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              Audit et sécurité
            </a>


            <a href="/ecommerce" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              E-commerce
            </a>


            <a href="/formation" className="px-4 py-2 rounded-full bg-blue-50 text-blue-900 font-semibold text-sm">
              Formation
            </a>


          </div>



          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start pt-2 sm:pt-4">


            <a
              href="#devis"
              className="btn-anim inline-flex items-center justify-center px-6 py-4 rounded-full text-white bg-primary hover:bg-[#5b3ad6] transition-all shadow-md text-base font-bold"
            >
              Demander un devis
              <ArrowRight className="ml-2" size={18}/>
            </a>


            <a
              href="#audit"
              className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-secondary bg-white border border-gray-300 hover:bg-gray-50"
            >
              Demander un audit
            </a>


            <a
              href={PERSONAL_INFO.phoneHref}
              className="btn-anim btn-call inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-secondary"
            >
              <Phone className="mr-2" size={18} aria-hidden="true" />
              Appeler le {PERSONAL_INFO.phone}
            </a>


          </div>



          <div className="flex justify-center md:justify-start gap-5 pt-2">

            {PERSONAL_INFO.socials.map((social)=>(
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-primary transition-colors p-2"
                aria-label={social.name}
              >
                <social.icon size={22}/>
              </a>
            ))}

          </div>


        </div>

                <div className="md:w-1/2 w-full flex justify-center relative py-6 sm:py-10 md:py-0">

          <div
            ref={frameRef}
            className="
              hero-frame
              relative
              w-[18rem]
              h-[14rem]
              min-[360px]:w-[20rem]
              min-[360px]:h-[16rem]
              sm:w-[28rem]
              sm:h-[22rem]
              md:w-[32rem]
              md:h-[26rem]
              max-w-[90vw]
              mx-auto
            "
          >



            {/* Badge React */}
            <div
              className="oc-float
                absolute
                top-2
                left-2
                sm:-left-6
                bg-white
                p-3
                rounded-xl
                shadow-lg
                z-20
                flex
                items-center
                gap-2
                border
                border-blue-100
              "
            >

              <div className="text-blue-500 bg-blue-50 p-2 rounded-lg">
                <Atom size={18}/>
              </div>

              <span className="font-bold text-secondary text-xs sm:text-sm">
                Appels et devis
              </span>

            </div>




            {/* Badge Accessibilité */}
            <div
              className="oc-float oc-float-late
                absolute
                top-8
                right-2
                sm:-right-8
                bg-white
                p-3
                rounded-xl
                shadow-lg
                z-20
                hidden
                md:flex
                items-center
                gap-2
                border
                border-green-100
              "
            >

              <div className="text-green-600 bg-green-50 p-2 rounded-lg">
                <span className="font-bold">
                  Aa
                </span>
              </div>


              <span className="font-bold text-secondary text-xs sm:text-sm">
                Site vitrine
              </span>


            </div>





            {/* Badge expertise */}
            <div
              className="
                absolute
                bottom-2
                right-2
                sm:-bottom-4
                sm:-right-4
                bg-white
                p-3
                rounded-xl
                shadow-xl
                z-20
                hidden
                sm:flex
                items-center
                gap-2
                border
                border-gray-100
              "
            >

              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Atom size={18}/>
              </div>


              <div>

                <p className="text-xs text-gray-500 font-bold uppercase">
                  Expertise
                </p>

                <p className="text-sm font-bold text-secondary">
                  Mobile
                </p>

              </div>


            </div>



          </div>


        </div>


      </div>


    </section>
  );
};


export default Hero;