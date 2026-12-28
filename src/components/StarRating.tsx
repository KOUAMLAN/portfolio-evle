import React from "react";

const StarRating: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const filled = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <p className="avis-stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true" className={index < filled ? "avis-star is-on" : "avis-star"}>
          ★
        </span>
      ))}
    </p>
  );
};

export default StarRating;
