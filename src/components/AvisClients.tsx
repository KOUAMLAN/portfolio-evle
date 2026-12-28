import React from "react";
import { PERSONAL_INFO } from "../personal";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_LISTING } from "../googleReviews";
import StarRating from "./StarRating";

const AvisClients: React.FC = () => {
  return (
    <section id="avis" aria-labelledby="avis-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="avis-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-2">
          Avis clients
        </h2>
        <div className="avis-summary">
          <p className="avis-score">{GOOGLE_REVIEWS_LISTING.ratingLabel}</p>
          <StarRating
            value={5}
            label={`${GOOGLE_REVIEWS_LISTING.ratingLabel} sur 5, ${GOOGLE_REVIEWS_LISTING.reviewCount} avis Google`}
          />
          <p className="text-secondary font-semibold">
            {GOOGLE_REVIEWS_LISTING.reviewCount} avis sur Google · {GOOGLE_REVIEWS_LISTING.name}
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
        <p className="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed mt-3 mb-3">
          Avis publiés sur la fiche Google {GOOGLE_REVIEWS_LISTING.name}, consultée le {GOOGLE_REVIEWS_LISTING.consultedOn}.
        </p>
        <p className="text-center mb-2">
          <a
            href={GOOGLE_REVIEWS_LISTING.mapsUrl}
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir les avis sur Google
          </a>
        </p>
        <p className="text-center">
          <a href="/avis/" className="text-primary font-semibold underline">
            Coordonnées, services et avis
          </a>
          {" · "}
          <a
            href={GOOGLE_REVIEWS_LISTING.mapsUrl}
            className="text-primary font-semibold underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Laisser un avis sur Google
          </a>
        </p>
        <p className="sr-only">
          Contact EVLE-Création : {PERSONAL_INFO.phone}, {PERSONAL_INFO.email}, evle-dev.fr.
        </p>
      </div>
    </section>
  );
};

export default AvisClients;
