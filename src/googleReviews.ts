export const GOOGLE_REVIEWS_LISTING = {
  name: "EVLE création",
  category: "Assistance et services informatiques",
  mapsUrl: "https://maps.google.com/maps?cid=15805622555747003542",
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
