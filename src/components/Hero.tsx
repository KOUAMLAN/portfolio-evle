import React, { useLayoutEffect, useRef } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Atom from "lucide-react/dist/esm/icons/atom";
import { PERSONAL_INFO } from "../personal";

const BLOCS = [
  {
    titre: "création de site internet",
    texte:
      "La création de site internet vous aide à présenter votre commerce, attirer des clients et faciliter la prise de contact.",
    image: "/image/accueil-site-internet.jpg",
    alt: "Commerçant présentant sa boutique à une cliente",
  },
  {
    titre: "création de site web",
    texte:
      "La création de site web s’adapte à vos objectifs, avec une navigation claire sur ordinateur, tablette et mobile.",
    image: "/image/accueil-site-web.jpg",
    alt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
  },
  {
    titre: "création de site vitrine",
    texte:
      "La création de site vitrine met en valeur vos services et vos informations essentielles pour encourager les appels et les demandes de devis.",
    image: "/image/accueil-site-vitrine.jpg",
    alt: "Cliente devant la vitrine d’un commerce",
  },
  {
    titre: "création de site e-commerce",
    texte:
      "Développez vos ventes en ligne avec une boutique pensée pour vos produits et vos clients.",
    image: "/image/accueil-ecommerce.jpg",
    alt: "Commerçante préparant un colis de produits",
  },
];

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
      created.src = "/image/hero-lcp.jpg?v=6";
      created.alt = "Artisan dans son atelier, au téléphone avec un client";
      created.width = 800;
      created.height = 450;
      img = created;
    }
    img.className =
      "relative w-full h-full object-cover object-center rounded-3xl border-4 border-white shadow-2xl z-10 bg-[#f7f7f8]";
    frame.prepend(img);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[100dvh] flex items-start pt-20 bg-white relative overflow-hidden w-full max-w-[100vw]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 w-full box-border">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-8 sm:gap-12">
          <div className="lg:w-1/2 w-full min-w-0 text-center lg:text-left space-y-4 sm:space-y-6">
            <p className="text-base sm:text-lg font-semibold text-secondary">
              EVLE-Création
            </p>

            <h1 className="font-heading font-extrabold text-secondary leading-snug tracking-tight text-center lg:text-left break-words text-[1.25rem] sm:text-3xl lg:text-5xl">
              Un site qui transforme vos visites en appels et en ventes
            </h1>

            <p className="font-heading font-extrabold text-secondary leading-snug tracking-tight text-center lg:text-left break-words text-[1.15rem] sm:text-2xl lg:text-4xl">
              Plus d’appels, de demandes de devis et de ventes grâce à un site adapté au mobile et à tous les écrans.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Un site clair, pensé pour vos clients et vos demandes de contact. EVLE-Création conçoit et reprend des sites pour les artisans, commerçants, petites entreprises et formateurs. Présentez votre activité, vos services et vos réalisations dans un site adapté au mobile.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center lg:justify-start">
              <a href={PERSONAL_INFO.phoneHref} className="btn-anim btn-call inline-flex items-center justify-center px-6 py-4 rounded-full text-white bg-secondary shadow-md text-base font-bold whitespace-nowrap">
                Appeler le {PERSONAL_INFO.phone}
              </a>
              <a href="#devis" className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold whitespace-nowrap">
                Demander un devis
                <ArrowRight className="ml-2" size={18}/>
              </a>
              <a href="#audit" className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-primary bg-white border border-primary font-semibold whitespace-nowrap">
                Demander un diagnostic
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

        <div className="mt-12 sm:mt-16 space-y-10 sm:space-y-14">
          {BLOCS.map((bloc, index) => (
            <article
              key={bloc.titre}
              className={`grid lg:grid-cols-2 gap-6 lg:gap-10 items-center ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="text-center lg:text-left">
                <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
                  {bloc.titre}
                </h2>
                <p className="mt-3 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  {bloc.texte}
                </p>
              </div>
              <img
                src={bloc.image}
                alt={bloc.alt}
                width={800}
                height={450}
                className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl"
                loading="lazy"
                decoding="async"
              />
            </article>
          ))}

          <article className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
                Création, reprise et maintenance
              </h2>
              <ul className="mt-3 text-sm sm:text-base text-gray-700 space-y-1 text-left">
                <li>Création de sites vitrines et de boutiques en ligne.</li>
                <li>Reprise, réparation et sécurisation de sites.</li>
                <li>Optimisation mobile et référencement naturel SEO.</li>
                <li>Maintenance, sauvegardes et mises à jour.</li>
                <li>Diagnostic pour repérer les obstacles aux appels et aux ventes.</li>
              </ul>
            </div>
            <img
              src="/image/accueil-maintenance.jpg"
              alt="Artisan vérifiant le suivi de son activité sur papier et ordinateur"
              width={800}
              height={450}
              className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl"
              loading="lazy"
              decoding="async"
            />
          </article>

          <article className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center lg:[&>div:first-child]:order-2">
            <div className="text-center lg:text-left">
              <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
                Des tarifs transparents
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                Les tarifs et le détail de chaque offre sont dans la section{" "}
                <a href="#tarifs" className="text-primary font-semibold underline">
                  Tarifs
                </a>
                . Les prestations incluses sont précisées avant le lancement du projet.
              </p>
            </div>
            <img
              src="/image/accueil-tarifs.jpg"
              alt="Commerçante remettant une commande au comptoir"
              width={800}
              height={450}
              className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl"
              loading="lazy"
              decoding="async"
            />
          </article>

          <article className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-sm sm:text-xl md:text-2xl font-heading font-bold text-secondary">
                Parlons de votre site
              </h2>
              <p className="mt-3 text-sm font-semibold text-secondary">
                Appelez le {PERSONAL_INFO.phone} ou écrivez à{" "}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">
                  {PERSONAL_INFO.email}
                </a>{" "}
                pour demander un devis ou un diagnostic.
              </p>
            </div>
            <img
              src="/image/accueil-parlons.jpg"
              alt="Artisan au téléphone pour parler d’un devis"
              width={800}
              height={450}
              className="w-full aspect-[16/9] object-cover rounded-3xl border-4 border-white shadow-xl"
              loading="lazy"
              decoding="async"
            />
          </article>
        </div>

        <div className="flex flex-wrap gap-3 pt-10 justify-center lg:justify-start">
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
            création de site e-commerce
          </a>
          <a href="/site-internet-artisan" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
            site internet artisan
          </a>
          <a href="/refonte-de-site-internet" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
            refonte de site internet
          </a>
          <a href="/formation" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
            Formation
          </a>
          <a href="/webdesigner" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
            Webdesigner
          </a>
          <a href="#realisations" className="px-4 py-2 rounded-full bg-[#f3f0ff] text-[#4c1d95] font-semibold text-sm">
            Réalisations
          </a>
        </div>

        <div className="flex justify-center lg:justify-start gap-5 pt-6">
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
    </section>
  );
};

export default Hero;
