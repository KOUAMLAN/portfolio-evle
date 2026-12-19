export type PriceOffer = {
  title: string;
  price: string;
  detail: string;
  included: string[];
  excluded: string[];
};

export const PAGE_PRICES: PriceOffer[] = [
  {
    title: "Site vitrine",
    price: "À partir de 500 €",
    detail: "Un site clair pour présenter l’activité et faire appeler.",
    included: [
      "Pages de l’activité, des services et de la zone",
      "Téléphone cliquable et formulaire de devis",
      "Affichage ordinateur, tablette et smartphone",
      "Mise en ligne après votre validation",
    ],
    excluded: [
      "Boutique en ligne et paiement",
      "Maintenance mensuelle",
      "Photos professionnelles et publicité payante",
    ],
  },
  {
    title: "Boutique",
    price: "À partir de 1 200 €",
    detail: "Un catalogue lisible jusqu’à la commande ou au devis.",
    included: [
      "Catalogue et fiches produits ou prestations",
      "Parcours clair sur téléphone",
      "Commande ou demande de devis",
      "Téléphone visible pour appeler",
    ],
    excluded: [
      "Paiement en ligne, sauf s’il est prévu au devis",
      "Photos produits et gestion de stock avancée",
      "Publicité payante",
    ],
  },
  {
    title: "Reprise",
    price: "250 €",
    detail: "On reprend le site existant pour débloquer les contacts.",
    included: [
      "Lecture du site et des accès disponibles",
      "Corrections convenues qui bloquent appels ou devis",
      "Amélioration mobile des pages importantes",
    ],
    excluded: [
      "Refonte complète du site",
      "Intervention si l’accès ou la plateforme ne le permet pas",
      "Nouvelles fonctions hors du périmètre convenu",
    ],
  },
  {
    title: "Diagnostic ciblé",
    price: "150 €",
    detail: "On voit ce qui empêche le site de convertir, puis on en parle.",
    included: [
      "Lecture du parcours : appel, devis, réservation ou vente",
      "Contrôle des accès, des formulaires et du HTTPS",
      "Liste claire des corrections",
      "Échange pour ouvrir le contact",
    ],
    excluded: [
      "Les corrections elles-mêmes, chiffrées ensuite",
      "Refonte du site",
      "Promesse de sécurité absolue",
    ],
  },
];

export const QUOTE_EXAMPLES: PriceOffer[] = [
  ...PAGE_PRICES,
  {
    title: "Maintenance",
    price: "À partir de 49 € / mois",
    detail: "Le site reste utile après la mise en ligne.",
    included: [
      "Contrôle des pages",
      "Corrections signalées",
      "Petites mises à jour",
    ],
    excluded: [
      "Refonte complète",
      "Nouvelles pages hors formule",
      "Publicité payante",
    ],
  },
  {
    title: "Plateforme de formation en ligne",
    price: "À partir de 1 290 €",
    detail: "Le visiteur comprend l’offre, puis s’inscrit ou appelle.",
    included: [
      "Programmes et public",
      "Dates de session",
      "Inscription ou demande de devis",
    ],
    excluded: [
      "Espace apprenant, paiement ou replay, sauf devis",
      "Création des contenus pédagogiques",
    ],
  },
];
