export type PriceOffer = {
  title: string;
  price: string;
  detail: string;
  delay: string;
  delivered: string;
  extra: string;
  included: string[];
  excluded: string[];
};

export const PAGE_PRICES: PriceOffer[] = [
  {
    title: "Site vitrine",
    price: "À partir de 500 € TTC",
    detail: "Présenter l’activité et faire appeler. Le site formateur de présentation suit ce prix.",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Remis : le site en ligne, les pages convenues, le téléphone et le formulaire.",
    extra: "Supplément : pages en plus, textes, boutique, ou contenus non fournis.",
    included: [
      "Pages de l’activité, des services et de la zone",
      "Téléphone cliquable et formulaire de devis",
      "Ordinateur, tablette et smartphone",
    ],
    excluded: [
      "Boutique en ligne et paiement",
      "Maintenance mensuelle",
      "Photos professionnelles et publicité payante",
      "Hébergement et nom de domaine, sauf s’ils figurent au devis",
    ],
  },
  {
    title: "Boutique",
    price: "À partir de 1 200 € TTC",
    detail: "Catalogue jusqu’à la commande ou au devis.",
    delay: "Délai : dans le devis, après les fiches, les photos et les accès.",
    delivered: "Remis : le catalogue, les fiches, le téléphone et la demande de commande ou de devis.",
    extra: "Paiement en ligne seulement s’il figure au devis.",
    included: [
      "Catalogue et fiches",
      "Commande ou demande de devis",
      "Téléphone visible",
    ],
    excluded: [
      "Paiement en ligne, sauf s’il est prévu au devis",
      "Photos produits et stock avancé",
      "Publicité payante",
      "Hébergement et nom de domaine, sauf s’ils figurent au devis",
    ],
  },
  {
    title: "Reprise",
    price: "250 € TTC",
    detail: "Débloquer les contacts sur un site déjà en ligne.",
    delay: "Délai : dans le devis, après les accès disponibles.",
    delivered: "Remis : le site corrigé sur le périmètre convenu.",
    extra: "Supplément : refonte complète, ou accès impossibles.",
    included: [
      "Lecture du site et des accès",
      "Corrections qui bloquent appels ou devis",
      "Pages importantes lisibles sur mobile",
    ],
    excluded: [
      "Refonte complète",
      "Intervention si l’accès ne le permet pas",
      "Fonctions hors périmètre",
    ],
  },
  {
    title: "Diagnostic ciblé",
    price: "150 € TTC",
    detail: "Voir ce qui empêche le site de convertir, puis en parler.",
    delay: "Délai : après l’adresse du site et les accès utiles.",
    delivered: "Remis : la liste des corrections, puis un échange.",
    extra: "Les corrections sont chiffrées ensuite.",
    included: [
      "Parcours appel, devis, réservation ou vente",
      "Accès, formulaires et HTTPS",
      "Liste des corrections",
    ],
    excluded: [
      "Les corrections elles-mêmes",
      "Refonte du site",
      "Promesse de sécurité absolue",
    ],
  },
];

export const QUOTE_EXAMPLES: PriceOffer[] = [
  ...PAGE_PRICES,
  {
    title: "Maintenance",
    price: "À partir de 49 € TTC / mois",
    detail: "Le site reste suivi après la mise en ligne.",
    delay: "Délai : selon la formule du devis.",
    delivered: "Remis : suivi des pages, corrections signalées, petites mises à jour.",
    extra: "Supplément : pages hors formule, ou publicité payante.",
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
    price: "À partir de 1 290 € TTC",
    detail: "Distincte du site formateur à 500 € TTC. Programmes, dates, puis inscription.",
    delay: "Délai : dans le devis, après les programmes et les dates.",
    delivered: "Remis : pages de formation, public, dates, inscription ou devis.",
    extra: "Espace apprenant, paiement ou replay : seulement s’ils figurent au devis.",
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
