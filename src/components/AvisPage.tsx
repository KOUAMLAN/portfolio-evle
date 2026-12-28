import React, { useEffect } from "react";
import { PERSONAL_INFO } from "../personal";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_LISTING } from "../googleReviews";
import StarRating from "./StarRating";
import Contact from "./Contact";
import Footer from "./Footer";

const SERVICES = [
  { href: "/creation/", label: "Création de site internet" },
  { href: "/ecommerce/", label: "Boutique en ligne" },
  { href: "/reprise/", label: "Reprise de site" },
  { href: "/maintenance/", label: "Maintenance" },
  { href: "/referencement/", label: "Référencement" },
  { href: "/formation/", label: "Plateforme de formation" },
  { href: "/tarifs/", label: "Tarifs" },
];

const AvisPage: React.FC = () => {
  useEffect(() => {
    document.getElementById("lcp-hero")?.remove();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-secondary font-sans">
      <main id="contenu" className="flex-1">
        <article className="pt-20 pb-4 px-4 sm:px-6 lg:px-8">
          <div className="page-stack">
            <p className="text-sm font-semibold text-primary mb-2">EVLE-Création</p>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-secondary mb-2 leading-tight">
              Avis clients et coordonnées
            </h1>
            <p className="text-base text-gray-600 leading-7 mb-4">
              Nom, services, téléphone et avis Google, à citer tels quels.
            </p>

            <section className="site-card mb-3">
              <h2 className="text-xl font-heading font-bold text-secondary mb-2">Coordonnées</h2>
              <p className="text-gray-700 leading-7">EVLE-Création</p>
              <p className="text-gray-700 leading-7">
                Téléphone{" "}
                <a href={PERSONAL_INFO.phoneHref} className="text-primary font-semibold">
                  {PERSONAL_INFO.phone}
                </a>
              </p>
              <p className="text-gray-700 leading-7">
                E-mail{" "}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary font-semibold">
                  {PERSONAL_INFO.email}
                </a>
              </p>
              <p className="text-gray-700 leading-7">
                Site{" "}
                <a href="https://evle-dev.fr/" className="text-primary font-semibold">
                  evle-dev.fr
                </a>
              </p>
              <p className="text-gray-700 leading-7">Basé à La Charité-sur-Loire. Travail possible à distance, en France.</p>
              <p className="text-gray-700 leading-7">
                Fiche Google actuelle{" "}
                <a href={PERSONAL_INFO.googleMaps} className="text-primary font-semibold" target="_blank" rel="noopener noreferrer">
                  Evle créations numériques
                </a>
              </p>
              <p className="text-gray-700 leading-7">
                Fiche Google avec les avis{" "}
                <a
                  href={GOOGLE_REVIEWS_LISTING.mapsUrl}
                  className="text-primary font-semibold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {GOOGLE_REVIEWS_LISTING.name}
                </a>
              </p>
            </section>

            <section className="site-card mb-3">
              <h2 className="text-xl font-heading font-bold text-secondary mb-2">Services</h2>
              <ul className="space-y-2">
                {SERVICES.map((service) => (
                  <li key={service.href}>
                    <a href={service.href} className="text-primary font-semibold">
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-3">
              <h2 className="text-xl font-heading font-bold text-secondary mb-2">Avis Google</h2>
              <div className="avis-summary">
                <p className="avis-score">{GOOGLE_REVIEWS_LISTING.ratingLabel}</p>
                <StarRating
                  value={5}
                  label={`${GOOGLE_REVIEWS_LISTING.ratingLabel} sur 5, ${GOOGLE_REVIEWS_LISTING.reviewCount} avis Google`}
                />
                <p className="text-secondary font-semibold">
                  {GOOGLE_REVIEWS_LISTING.reviewCount} avis · {GOOGLE_REVIEWS_LISTING.category}
                </p>
              </div>
              <div className="avis-grid">
                {GOOGLE_REVIEWS.map((review) => (
                  <article key={review.author} className="site-card avis-card">
                    <h3 className="text-lg font-heading font-bold text-secondary mb-1">{review.author}</h3>
                    <p className="text-sm text-gray-600 mb-1">{review.meta}</p>
                    <StarRating value={review.stars} label={`${review.stars} étoiles sur 5`} />
                    <p className="text-sm text-gray-600 mb-2">
                      {review.when} · {review.visited}
                    </p>
                    {review.text.split("\n\n").map((paragraph) => (
                      <p key={paragraph} className="text-gray-700 leading-snug mb-2">
                        {paragraph}
                      </p>
                    ))}
                    {review.original ? <p className="text-sm text-gray-600">{review.original}</p> : null}
                  </article>
                ))}
              </div>
              <p className="text-gray-600 leading-7 mt-3">
                Textes repris de la fiche Google {GOOGLE_REVIEWS_LISTING.name}, consultée le {GOOGLE_REVIEWS_LISTING.consultedOn}.
              </p>
              <p className="mt-3">
                <a
                  href={GOOGLE_REVIEWS_LISTING.mapsUrl}
                  className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Laisser un avis sur Google
                </a>
              </p>
            </section>
          </div>
        </article>
        <Contact compact showDevis showDiagnostic={false} showCallback={false} />
      </main>
      <Footer />
    </div>
  );
};

export default AvisPage;
