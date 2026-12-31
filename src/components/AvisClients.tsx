import React from "react";
import { PERSONAL_INFO } from "../personal";
import { GOOGLE_REVIEWS_LISTING } from "../googleReviews";
import ReviewCards, { ReviewSummary } from "./ReviewCards";

const AvisClients: React.FC = () => {
  return (
    <section id="avis" aria-labelledby="avis-title" className="scroll-mt-28 py-4 sm:py-8 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="avis-title" className="text-3xl sm:text-4xl font-heading font-extrabold text-secondary text-center mb-2">
          Avis clients
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto leading-relaxed mb-4">
          Avis Google · note {GOOGLE_REVIEWS_LISTING.ratingLabel}
        </p>
        <ReviewSummary />
        <ReviewCards />
        <div className="avis-actions justify-center">
          <a
            href={PERSONAL_INFO.phoneHref}
            className="btn-anim inline-flex items-center justify-center px-5 py-3 rounded-full text-white bg-primary hover:bg-[#5b3ad6] font-semibold"
          >
            Appeler {PERSONAL_INFO.phone}
          </a>
          <a
            href={PERSONAL_INFO.googleReviews}
            className="btn-anim avis-btn-secondary inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold"
          >
            Lire les avis sur Google
          </a>
          <a
            href={PERSONAL_INFO.googleReviewWrite}
            className="btn-anim avis-btn-secondary inline-flex items-center justify-center px-5 py-3 rounded-full font-semibold"
          >
            Laisser un avis sur Google
          </a>
        </div>
      </div>
    </section>
  );
};

export default AvisClients;
