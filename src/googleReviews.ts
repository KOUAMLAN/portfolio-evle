export const GOOGLE_REVIEWS_LISTING = {
  name: "Evle créations numériques",
  category: "Concepteur de sites Web",
  mapsUrl: "https://maps.google.com/maps?cid=7825251210524493275",
  consultedOn: "29 décembre 2026",
  website: "evle-dev.fr",
  phone: "07 46 19 64 09",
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
