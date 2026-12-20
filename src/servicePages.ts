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
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    path: "/creation",
    title: "Création site e-commerce TPE | EVLE-Création",
    description:
      "Site vitrine à partir de 500 € et boutique à partir de 1 200 € pour artisans, commerçants et formateurs.",
    heading: "Création de sites",
    intro:
      "EVLE-Création crée le site des TPE, PME, artisans, commerçants et formateurs. Le site vitrine est à partir de 500 €. La boutique est à partir de 1 200 €. Un beau site ne suffit pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients.",
    points: [
      "Site vitrine à partir de 500 € : activité, services, zone et formulaire",
      "Boutique à partir de 1 200 € : catalogue, fiches et commande ou devis",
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
      "Vous avez déjà un site ? La reprise est à 250 €. EVLE-Création peut intervenir sur WordPress, Wix, Shopify ou un site créé avec un outil d’IA, sous réserve de compatibilité et d’accès. L’objectif : que le site convertisse plus vite.",
    points: [
      "Reprise à 250 €",
      "Lecture du site actuel et des accès disponibles",
      "WordPress, Wix, Shopify ou outil d’IA, si la plateforme le permet",
      "Correction de ce qui bloque les visites, les appels ou les devis",
      "Amélioration du mobile et des pages importantes",
      "Si l’accès ou la plateforme ne le permet pas, le devis le dit clairement",
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance site internet entreprise | EVLE-Création",
    description:
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME. Site vitrine à partir de 500 €, reprise 250 €, diagnostic ciblé 150 €.",
    heading: "Maintenance site internet entreprise",
    intro:
      "La maintenance site internet entreprise garde le site utile après la mise en ligne : pages, formulaire, mises à jour et petites modifications. Un site entretenu doit continuer à convertir les visiteurs en clients.",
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
      "Le diagnostic ciblé coûte 150 €. Il sert à voir ce qui bloque les appels et les devis. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue. Un beau site et un bon référencement ne suffisent pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients. Le 07 46 19 64 09, on en parle tout de suite.",
    points: [
      "Diagnostic ciblé à 150 €, pour ouvrir le contact",
      "Inclus : contrôle des accès, des formulaires et du HTTPS",
      "Inclus : lecture du parcours appel, devis, réservation ou vente",
      "Même lecture pour WordPress, Wix, Shopify ou un site issu d’un outil d’IA, si l’accès est possible",
      "Inclus : liste des corrections, puis devis",
      "Non inclus : les corrections, la refonte et toute promesse de sécurité absolue",
    ],
  },
  {
    path: "/ecommerce",
    title: "Création site e-commerce TPE | Boutique | EVLE-Création",
    description:
      "Boutique en ligne à partir de 1 200 € pour une TPE : fiches produits, téléphone et demande de commande.",
    heading: "E-commerce",
    intro:
      "La boutique est à partir de 1 200 €. Elle met les produits ou les prestations devant le client, sur téléphone, jusqu’à la commande ou au devis. Un beau catalogue ne suffit pas : la boutique doit convertir rapidement.",
    points: [
      "Boutique à partir de 1 200 €",
      "Catalogue et fiches claires",
      "Parcours mobile",
      "Commande ou demande de devis",
      "Paiement en ligne étudié selon le projet",
      "Pages produits lisibles pour Google",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation en ligne | EVLE-Création",
    description:
      "Plateforme de formation en ligne pour formateurs et organismes : programmes, dates, public et inscription.",
    heading: "Plateforme de formation en ligne",
    intro:
      "EVLE-Création construit la plateforme de formation en ligne d’un formateur indépendant ou d’un organisme. Le visiteur comprend le programme, le public, les dates, puis s’inscrit ou demande un devis. Un beau site ne suffit pas : la page doit convertir rapidement.",
    points: [
      "Une page par formation : titre, programme, public et modalité",
      "Dates des sessions et nombre de places",
      "Inscription ou demande de renseignement",
      "Lecture claire sur téléphone",
      "Présentation de l’intervenant et de son expérience",
      "Espace apprenant, paiement ou replay : chiffrés dans le devis, après vérification du besoin",
    ],
    sections: [
      {
        heading: "Pour qui",
        text: "Formateurs indépendants, organismes de formation, coaches et enseignants qui vendent une session, un parcours ou une inscription.",
      },
      {
        heading: "Ce que le visiteur fait",
        text: "Il choisit une formation, lit le programme, vérifie la date, puis appelle, s’inscrit ou demande un devis. Le bouton d’appel reste le 07 46 19 64 09.",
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
      "Chaque page vise une recherche réelle. Être trouvé sur Google ne suffit pas. Un beau site et un bon référencement doivent mener à un appel, un devis ou une vente. Site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic ciblé 150 €. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients.",
    points: [
      "Un sujet par page, avec un titre compréhensible",
      "Maintenance site internet entreprise sur la page maintenance",
      "Diagnostic ciblé à 150 € sur la page diagnostic",
      "Création site e-commerce TPE sur les pages création et boutique",
      "Site rapide et lisible sur téléphone",
      "Parcours clair jusqu’à l’appel ou au devis",
    ],
  },
  {
    path: "/webdesigner",
    title: "Webdesigner | création de site internet | EVLE-Création",
    description:
      "Webdesigner EVLE-Création : création de site internet, création de site web et création de site vitrine pour artisans, commerçants, TPE et PME. Appelez le 07 46 19 64 09.",
    heading: "Webdesigner",
    intro:
      "EVLE-Création est le webdesigner qui crée le site des artisans, commerçants, TPE, PME et formateurs. La création de site internet, la création de site web et la création de site vitrine servent à présenter l’activité et à faire appeler. Un beau site ne suffit pas. Appelez-moi maintenant : il vous faut un site qui convertit vos visiteurs en clients.",
    image: "/image/accueil-site-web.jpg",
    imageAlt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
    points: [
      "Création de site internet pour présenter le commerce et faciliter le contact",
      "Création de site web lisible sur ordinateur, tablette et mobile",
      "Création de site vitrine à partir de 500 €",
      "Boutique à partir de 1 200 € si un catalogue est nécessaire",
      "Téléphone visible : 07 46 19 64 09",
    ],
    sections: [
      {
        heading: "Ce que fait le webdesigner",
        text: "Le webdesigner prépare les pages, les textes utiles, le téléphone cliquable et le formulaire. Le visiteur comprend l’activité, puis appelle ou demande un devis.",
      },
      {
        heading: "Pour qui",
        text: "Artisans, commerçants, restaurants, entreprises de nettoyage, photographes, TPE, PME et formateurs, à La Charité-sur-Loire et partout en France.",
      },
    ],
  },
];
