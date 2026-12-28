export const GOOGLE_REVIEWS_LISTING = {
  name: "Evle-Créations",
  category: "Concepteur de sites Web",
  ratingLabel: "5,0",
  reviewCount: 3,
  mapsUrl: "https://maps.google.com/maps?cid=15145187194798551573",
  consultedOn: "28 décembre 2026",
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

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: "Dylan",
    meta: "Local Guide · 19 avis",
    stars: 5,
    when: "il y a 6 jours",
    visited: "Visité en décembre",
    text: "Une personne qui maîtrise parfaitement son domaine, et cela se ressent clairement dans la qualité des sites qu’elle réalise. Un vrai professionnalisme, un travail soigné et un résultat à la hauteur des attentes. Je recommande vivement !\n\nCela fait plaisir d’être en relation avec une personne humaine et passionné",
  },
  {
    author: "Yan Fabrice Nyimgnia nyaheu",
    meta: "1 avis",
    stars: 5,
    when: "il y a 8 mois",
    visited: "Visité en avril",
    text: "Création des meubles maison",
  },
  {
    author: "Luc Antoine",
    meta: "3 avis",
    stars: 5,
    when: "il y a 10 mois",
    visited: "Visité en février",
    text: "Top",
    original: "Avis publié en anglais. Google l’affiche en français sous la forme « Haut ».",
  },
];
