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
    detail: "Un site clair pour présenter l’activité et faire appeler. Le site formateur de présentation suit ce même prix de départ.",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : pages en plus, textes à rédiger, boutique, ou contenus non fournis.",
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
    price: "À partir de 1 200 € TTC",
    detail: "Un catalogue lisible jusqu’à la commande ou au devis.",
    delay: "Délai indicatif : indiqué dans le devis, après réception des fiches, des photos et des accès.",
    delivered: "Remis au client : le catalogue en ligne, les fiches convenues, le téléphone et la demande de commande ou de devis.",
    extra: "Supplément possible : fiches en plus, photos produits, stock avancé. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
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
    price: "250 € TTC",
    detail: "On reprend le site existant pour débloquer les contacts.",
    delay: "Délai indicatif : indiqué dans le devis, après réception des accès disponibles.",
    delivered: "Remis au client : le site corrigé sur le périmètre convenu, avec le téléphone et le formulaire plus visibles.",
    extra: "Supplément possible : refonte complète, nouvelles fonctions, ou intervention impossible faute d’accès.",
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
    price: "150 € TTC",
    detail: "On voit ce qui empêche le site de convertir, puis on en parle.",
    delay: "Délai indicatif : indiqué après réception de l’adresse du site et des accès utiles.",
    delivered: "Remis au client : la liste des corrections, puis un échange pour présenter les conclusions.",
    extra: "Supplément possible : les corrections elles-mêmes, chiffrées ensuite dans un devis séparé.",
    included: [
      "Lecture du parcours : appel, devis, réservation ou vente",
      "Contrôle des accès, des formulaires et du HTTPS",
      "Liste claire des corrections",
      "Échange pour présenter les conclusions",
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
    price: "À partir de 49 € TTC / mois",
    detail: "Le site reste utile après la mise en ligne.",
    delay: "Délai indicatif : selon la formule choisie dans le devis.",
    delivered: "Remis au client : le suivi des pages, les corrections signalées et les petites mises à jour prévues.",
    extra: "Supplément possible : refonte, nouvelles pages hors formule, ou publicité payante.",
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
    detail: "Prestation distincte du site formateur à 500 € TTC. Le visiteur comprend l’offre, puis s’inscrit ou appelle.",
    delay: "Délai indicatif : indiqué dans le devis, après réception des programmes et des dates.",
    delivered: "Remis au client : les pages de formation, le public, les dates prévues et l’inscription ou la demande de devis.",
    extra: "Supplément possible : espace apprenant, paiement en ligne ou replay, seulement s’ils figurent au devis.",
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
