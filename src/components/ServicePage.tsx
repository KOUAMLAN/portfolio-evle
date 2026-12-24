import React, { useEffect } from "react";
import { ServicePage as ServicePageData } from "../servicePages";
import { photosForPath } from "../pagePhotos";
import { QuestionText } from "../keepQuestionMark";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Contact from "./Contact";
import Footer from "./Footer";
import PageLinks from "./PageLinks";
import PhotoGallery from "./PhotoGallery";

const SHORT_OFFER_PATHS = new Set([
  "/creation",
  "/ecommerce",
  "/creation-de-site-internet-pour-artisans",
  "/creation-de-site-internet-pour-formateurs",
  "/site-internet-commercant",
  "/reprise",
  "/maintenance",
]);

const ServicePage: React.FC<{ page: ServicePageData }> = ({ page }) => {
  const shortOffer = SHORT_OFFER_PATHS.has(page.path);

  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
    document.getElementById("lcp-copy")?.remove();
    document.getElementById("static-mobile-nav")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans overflow-x-hidden">
      <main id="contenu" className="flex-1">
        <article className={`${shortOffer ? "pt-20 pb-4" : "pt-24 pb-8"} px-4 sm:px-6 lg:px-8`}>
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-3">EVLE-Création</p>
            <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-secondary mb-3 leading-tight">
              <QuestionText text={page.heading} />
            </h1>
            {page.intro ? (
              <p className={`${shortOffer ? "text-base leading-7 mb-4" : "text-lg leading-8 mb-6"} text-gray-600`}>
                <QuestionText text={page.intro} />
              </p>
            ) : null}
            {page.path === "/site-internet-commercant"
              ? page.sections?.map((section) => (
                  <section key={section.heading} className={`site-card ${shortOffer ? "mb-4" : "mb-5"}`}>
                    <h2 className="text-xl font-heading font-bold text-secondary mb-3">
                      <QuestionText text={section.heading} />
                    </h2>
                    {section.text.split("\n\n").map((paragraph) => (
                      <p key={paragraph} className="text-gray-600 leading-7 mb-3 last:mb-0">
                        <QuestionText text={paragraph} />
                      </p>
                    ))}
                  </section>
                ))
              : null}
            {page.offerPrice ? (
              <section className={`site-card ${shortOffer ? "mb-4" : "mb-5"}`}>
                <h2 className="text-xl font-heading font-bold text-secondary mb-2">
                  {page.offerTitle || "Cette offre"}
                </h2>
                <p className="text-primary font-bold text-lg mb-3">{page.offerPrice}</p>
                {page.delay ? <p className="text-gray-700 leading-relaxed mb-2">{page.delay}</p> : null}
                {page.delivered ? <p className="text-gray-700 leading-relaxed mb-2">{page.delivered}</p> : null}
                {page.extra ? <p className="text-gray-700 leading-relaxed">{page.extra}</p> : null}
                <p className="mt-4">
                  <a href="/tarifs/" className="text-primary font-semibold underline">
                    Voir le détail des tarifs
                  </a>
                </p>
              </section>
            ) : null}
            <div className={`site-card-actions ${shortOffer ? "mb-4" : "mb-6"}`}>
              <a
                href="#devis"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
              >
                Écrire le projet
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
              </a>
            </div>
            {page.steps?.length ? (
              <section className={`site-card ${shortOffer ? "mb-4" : "mb-5"}`}>
                <h2 className="text-xl font-heading font-bold text-secondary mb-3">
                  <QuestionText text={page.stepsHeading || "Étapes jusqu’à la mise en ligne"} />
                </h2>
                <ol className="list-decimal pl-5 space-y-2 text-gray-700 leading-7">
                  {page.steps.map((step) => (
                    <li key={step}>
                      <QuestionText text={step} />
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {page.path === "/site-internet-commercant"
              ? null
              : page.sections?.map((section) => (
              <section key={section.heading} className={`site-card ${shortOffer ? "mb-4" : "mb-5"}`}>
                <h2 className="text-xl font-heading font-bold text-secondary mb-3">
                  <QuestionText text={section.heading} />
                </h2>
                <p className="text-gray-600 leading-7">
                  <QuestionText text={section.text} />
                </p>
              </section>
            ))}
            {page.points.length ? (
              <ul className={`site-card space-y-3 ${shortOffer ? "mb-4" : "mb-5"}`}>
                {page.points.map((point) => (
                  <li key={point} className="flex gap-3 text-gray-700 leading-relaxed">
                    <span className="text-primary" aria-hidden="true">•</span>
                    <span>
                      <QuestionText text={point} />
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
            {page.closingSections
              ?.filter((section) => !(shortOffer && section.heading === "Parlons de votre projet"))
              .map((section) => (
              <section key={section.heading} className={`site-card ${shortOffer ? "mb-4" : "mb-5"}`}>
                <h2 className="text-xl font-heading font-bold text-secondary mb-3">
                  <QuestionText text={section.heading} />
                </h2>
                {section.heading === "Parlons de votre projet" ? (
                  <p className="text-gray-600 leading-8">
                    <QuestionText text={section.text} />{" "}
                    <a href="mailto:williams@evle-dev.fr" className="text-primary font-semibold underline">
                      williams@evle-dev.fr
                    </a>
                    .
                  </p>
                ) : (
                  <p className="text-gray-600 leading-8">
                    <QuestionText text={section.text} />
                  </p>
                )}
              </section>
            ))}
            {shortOffer ? null : (
            <div className="site-card-actions">
              <a
                href="#devis"
                className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary font-semibold"
              >
                Écrire le projet
                <ArrowRight className="btn-arrow ml-1.5" size={14} aria-hidden="true" />
              </a>
            </div>
            )}
            <PageLinks current={`${page.path}/`} />
          </div>
        </article>
        <PhotoGallery
          photos={photosForPath(page.path)}
          note={shortOffer ? "Touchez une photo pour l’agrandir." : undefined}
        />
        <Contact compact showDiagnostic={page.path === "/securite"} />
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
