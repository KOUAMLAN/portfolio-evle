export type ServicePage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  points: string[];
  sections?: { heading: string; text: string }[];
  image?: string;
  imageAlt?: string;
  offerTitle?: string;
  offerPrice?: string;
  delay?: string;
  delivered?: string;
  extra?: string;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    path: "/creation",
    title: "Création de site internet | EVLE-Création",
    description:
      "Création de site internet pour artisans, commerçants, TPE et formateurs. Site vitrine à partir de 500 €.",
    heading: "Création de site internet",
    intro:
      "EVLE-Création crée le site des TPE, PME, artisans, commerçants et formateurs. Cette page présente la création. La boutique, la reprise et le diagnostic ont chacun leur page.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : pages en plus, textes à rédiger, ou contenus non fournis.",
    points: [
      "Site vitrine à partir de 500 € : activité, services, zone et formulaire",
      "Affichage soigné sur téléphone",
      "Pages prévues pour être trouvées sur Google",
      "Mise en ligne après validation",
    ],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise d’un site à 250 € : WordPress, Wix, Shopify ou outil d’IA, selon la compatibilité et les accès.",
    heading: "Reprise de sites existants",
    intro:
      "Vous avez déjà un site ? La reprise est à 250 €. EVLE-Création peut intervenir sur WordPress, Wix, Shopify ou un site créé avec un outil d’IA, sous réserve de compatibilité et d’accès.",
    offerTitle: "Reprise",
    offerPrice: "250 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des accès disponibles.",
    delivered: "Remis au client : le site corrigé sur le périmètre convenu, avec le téléphone et le formulaire plus visibles.",
    extra: "Supplément possible : nouvelles fonctions hors du périmètre, ou intervention impossible faute d’accès.",
    points: [
      "Reprise à 250 €",
      "Lecture du site actuel et des accès disponibles",
      "WordPress, Wix, Shopify ou outil d’IA, si la plateforme le permet",
      "Correction de ce qui bloque les visites, les appels ou les devis",
      "Amélioration du mobile et des pages importantes",
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance site internet entreprise | EVLE-Création",
    description:
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME. À partir de 49 € par mois.",
    heading: "Maintenance site internet entreprise",
    intro:
      "La maintenance site internet entreprise garde le site utile après la mise en ligne : pages, formulaire, mises à jour et petites modifications.",
    offerTitle: "Maintenance",
    offerPrice: "À partir de 49 € / mois",
    delay: "Délai indicatif : selon la formule choisie dans le devis.",
    delivered: "Remis au client : le suivi des pages, les corrections signalées et les petites mises à jour prévues.",
    extra: "Supplément possible : nouvelles pages hors formule, ou intervention hors suivi.",
    points: [
      "Suivi essentiel : contrôle des pages et corrections signalées",
      "Suivi régulier : mises à jour et changements de contenu",
      "Suivi prioritaire : intervention plus rapide et bilan des demandes",
      "Sauvegardes selon ce que l’hébergeur permet",
      "Chaque formule est chiffrée sur devis",
    ],
  },
  {
    path: "/securite",
    title: "Diagnostic ciblé 150 € | EVLE-Création",
    description:
      "Diagnostic ciblé à 150 € : voir pourquoi le site n’attire pas d’appels, avec la liste de ce qui est inclus et exclu.",
    heading: "Diagnostic ciblé — 150 €",
    intro:
      "Le diagnostic ciblé coûte 150 €. Il sert à voir ce qui bloque les appels et les devis. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue.",
    offerTitle: "Diagnostic ciblé",
    offerPrice: "150 €",
    delay: "Délai indicatif : indiqué après réception de l’adresse du site et des accès utiles.",
    delivered: "Remis au client : la liste des corrections, puis un échange pour ouvrir le contact.",
    extra: "Supplément possible : les corrections elles-mêmes, chiffrées ensuite dans un devis séparé.",
    points: [
      "Diagnostic ciblé à 150 €, pour ouvrir le contact",
      "Inclus : contrôle des accès, des formulaires et du HTTPS",
      "Inclus : lecture du parcours appel, devis, réservation ou vente",
      "Inclus : liste des corrections, puis devis",
      "Non inclus : les corrections, la refonte et toute promesse de sécurité absolue",
    ],
  },
  {
    path: "/ecommerce",
    title: "création de site e-commerce | EVLE-Création",
    description:
      "création de site e-commerce pour une TPE : boutique à partir de 1 200 €, fiches produits, téléphone et demande de commande. Le paiement en ligne n’est pas inclus sauf s’il figure au devis.",
    heading: "création de site e-commerce",
    intro:
      "La création de site e-commerce met les produits ou les prestations devant le client, sur téléphone, jusqu’à la commande ou au devis. La boutique est à partir de 1 200 €. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
    image: "/image/accueil-ecommerce.jpg",
    imageAlt: "Commerçante préparant un colis de produits",
    offerTitle: "Boutique",
    offerPrice: "À partir de 1 200 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des fiches, des photos et des accès.",
    delivered: "Remis au client : le catalogue en ligne, les fiches convenues, le téléphone et la demande de commande ou de devis.",
    extra: "Supplément possible : fiches en plus, photos produits, stock avancé. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
    points: [
      "Boutique à partir de 1 200 €",
      "Catalogue et fiches claires",
      "Parcours mobile",
      "Commande ou demande de devis",
      "Paiement en ligne non inclus, sauf s’il figure au devis",
      "Pages produits lisibles pour Google",
    ],
  },
  {
    path: "/site-internet-artisan",
    title: "site internet artisan | EVLE-Création",
    description:
      "site internet artisan : présenter le métier, la zone et le téléphone, pour être appelé depuis le mobile. Site vitrine à partir de 500 €.",
    heading: "site internet artisan",
    intro:
      "Un site internet artisan sert à être trouvé, puis appelé. Le visiteur voit le métier, la ville, les prestations et la zone, puis appelle ou demande un devis. Le site vitrine est à partir de 500 €.",
    image: "/image/carte-artisan-reel.jpg",
    imageAlt: "Plombier en intervention sous un évier",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages du métier, le téléphone cliquable et le formulaire de devis.",
    extra: "Supplément possible : pages en plus, photos professionnelles, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Prestations lisibles sur téléphone",
      "Téléphone cliquable en haut de page",
      "Formulaire de demande de devis",
      "Site vitrine à partir de 500 €",
    ],
    sections: [
      {
        heading: "Ce que le visiteur doit pouvoir faire",
        text: "Il comprend le métier, voit la zone, puis appelle. Le numéro reste visible sur ordinateur et sur mobile.",
      },
    ],
  },
  {
    path: "/refonte-de-site-internet",
    title: "refonte de site internet | EVLE-Création",
    description:
      "refonte de site internet : reprendre un site existant pour remettre l’activité, le téléphone et le formulaire en évidence. Le périmètre est précisé dans le devis.",
    heading: "refonte de site internet",
    intro:
      "La refonte de site internet sert quand le site actuel ne présente plus clairement l’activité, ou quand le téléphone et le formulaire sont difficiles à trouver. La reprise à 250 € corrige ce qui bloque. Une refonte plus large est chiffrée dans le devis, après lecture du site et des accès.",
    image: "/image/carte-reprise-reel.jpg",
    imageAlt: "Commerçante regardant son téléphone au comptoir",
    offerTitle: "Reprise ou refonte",
    offerPrice: "Reprise 250 € · refonte sur devis",
    delay: "Délai indicatif : indiqué dans le devis, après lecture du site actuel et des accès.",
    delivered: "Remis au client : le site repris ou refondu selon le périmètre écrit dans le devis.",
    extra: "Supplément possible : nouvelles pages, boutique, ou contenus à créer. Si l’accès n’est pas possible, le devis le dit.",
    points: [
      "Lecture du site actuel",
      "Téléphone et formulaire remis en évidence",
      "Pages importantes lisibles sur mobile",
      "Reprise à 250 € si le périmètre le permet",
      "Refonte plus large chiffrée dans le devis",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation en ligne | EVLE-Création",
    description:
      "Plateforme de formation en ligne pour formateurs et organismes : programmes, dates, public et inscription. À partir de 1 290 €.",
    heading: "Plateforme de formation en ligne",
    intro:
      "EVLE-Création construit la plateforme de formation en ligne d’un formateur indépendant ou d’un organisme. Le visiteur comprend le programme, le public et les dates, puis s’inscrit ou demande un devis.",
    offerTitle: "Plateforme de formation",
    offerPrice: "À partir de 1 290 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des programmes et des dates.",
    delivered: "Remis au client : les pages de formation, le public, les dates prévues et l’inscription ou la demande de devis.",
    extra: "Supplément possible : espace apprenant, paiement en ligne ou replay, seulement s’ils figurent au devis.",
    points: [
      "Une page par formation : titre, programme, public et modalité",
      "Dates des sessions et nombre de places, selon le projet",
      "Inscription ou demande de renseignement",
      "Lecture claire sur téléphone",
      "Espace apprenant, paiement ou replay : chiffrés dans le devis",
    ],
    sections: [
      {
        heading: "Pour qui",
        text: "Formateurs indépendants, organismes de formation, coaches et enseignants qui vendent une session, un parcours ou une inscription.",
      },
    ],
  },
  {
    path: "/referencement",
    title: "Référencement site TPE | EVLE-Création",
    description:
      "Le référencement aide à être trouvé. Il ne suffit pas : le site doit convertir rapidement un visiteur en client.",
    heading: "Référencement",
    intro:
      "Chaque page vise une recherche réelle. Être trouvé sur Google doit mener à un appel, un devis ou une vente.",
    points: [
      "Un sujet par page, avec un titre compréhensible",
      "Site rapide et lisible sur téléphone",
      "Parcours clair jusqu’à l’appel ou au devis",
    ],
  },
  {
    path: "/webdesigner",
    title: "Webdesigner | création de site internet | EVLE-Création",
    description:
      "Webdesigner EVLE-Création : création de site internet, création de site web et création de site vitrine pour artisans, commerçants, TPE et PME.",
    heading: "Webdesigner",
    intro:
      "EVLE-Création est le webdesigner qui crée le site des artisans, commerçants, TPE, PME et formateurs. La création de site internet, la création de site web et la création de site vitrine servent à présenter l’activité et à faire appeler.",
    image: "/image/accueil-site-web.jpg",
    imageAlt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : pages en plus, boutique, ou contenus non fournis.",
    points: [
      "Création de site internet pour présenter le commerce et faciliter le contact",
      "Création de site web lisible sur ordinateur, tablette et mobile",
      "Création de site vitrine à partir de 500 €",
    ],
  },
];
