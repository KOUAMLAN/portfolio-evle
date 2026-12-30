export const GOOGLE_REVIEWS_LISTING = {
  name: "Evle-Créations",
  category: "Concepteur de sites Web",
  mapsUrl: "https://maps.google.com/maps?cid=15145187194798551573",
  consultedOn: "30 décembre 2026",
  website: "evle-dev.fr",
};

export type GoogleReview = {
  author: string;
  meta: string;
  stars: number;
  when: string;
  visited: string;
  text: string;
  original?: string;
};

export const GOOGLE_REVIEWS: GoogleReview[] = [];
