import React from "react";
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_LISTING } from "../googleReviews";
import StarRating from "./StarRating";

export const ReviewSummary: React.FC = () => {
  return (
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
  );
};

const ReviewCards: React.FC = () => {
  return (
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
        </article>
      ))}
    </div>
  );
};

export default ReviewCards;
