export type ServicePage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  points: string[];
  sections?: { heading: string; text: string }[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    path: "/creation",
    title: "Création site e-commerce TPE | EVLE-Création",
    description:
      "Création de sites vitrines et création site e-commerce TPE pour artisans, commerçants et formateurs.",
    heading: "Création de sites",
    intro:
      "EVLE-Création crée le site des TPE, PME, artisans, commerçants et formateurs. Une vitrine ou une création site e-commerce TPE, avec un parcours clair jusqu’au devis.",
    points: [
      "Site vitrine : activité, services, zone et formulaire",
      "Création site e-commerce TPE : catalogue, fiches et commande ou devis",
      "Affichage soigné sur téléphone",
      "Pages prévues pour être trouvées sur Google",
      "Mise en ligne après validation",
    ],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise d’un site déjà en ligne : WordPress, Wix, Shopify ou outil d’IA, selon la compatibilité et les accès.",
    heading: "Reprise de sites existants",
    intro:
      "Vous avez déjà un site ? EVLE-Création peut intervenir sur WordPress, Wix, Shopify ou un site créé avec un outil d’IA, sous réserve de compatibilité et d’accès.",
    points: [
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
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME.",
    heading: "Maintenance site internet entreprise",
    intro:
      "La maintenance site internet entreprise garde le site utile après la mise en ligne : pages, formulaire, mises à jour et petites modifications.",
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
    title: "Audit sécurité site WordPress | EVLE-Création",
    description:
      "Audit sécurité site WordPress, Wix, Shopify ou site sur mesure : accès, formulaires, HTTPS et corrections.",
    heading: "Audit technique et sécurité",
    intro:
      "L’audit sécurité site WordPress, ou d’un site Wix, Shopify ou sur mesure, sert à repérer ce qui bloque les visiteurs ou expose le site. L’intervention dépend de la compatibilité et des accès.",
    points: [
      "Contrôle des accès, des formulaires et du HTTPS",
      "Audit sécurité site WordPress lorsque le site est sous WordPress",
      "Même lecture pour Wix, Shopify ou un site issu d’un outil d’IA, si l’accès est possible",
      "Liste des corrections, puis devis",
      "Pas de promesse de sécurité absolue",
    ],
  },
  {
    path: "/ecommerce",
    title: "Création site e-commerce TPE | Boutique | EVLE-Création",
    description:
      "Boutique en ligne pour une TPE : fiches produits, téléphone et demande de commande.",
    heading: "E-commerce",
    intro:
      "La création site e-commerce TPE met les produits ou les prestations devant le client, sur téléphone, jusqu’à la commande ou au devis.",
    points: [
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
      "EVLE-Création construit la plateforme de formation en ligne d’un formateur indépendant ou d’un organisme. Le visiteur comprend le programme, le public, les dates, puis s’inscrit ou demande un devis.",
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
      "Pages rédigées pour les recherches des clients : maintenance site internet entreprise, audit sécurité site WordPress, création site e-commerce TPE.",
    heading: "Référencement",
    intro:
      "Chaque page vise une recherche réelle : maintenance site internet entreprise, audit sécurité site WordPress, création site e-commerce TPE. Le texte décrit le service, puis mène au devis.",
    points: [
      "Un sujet par page, avec un titre compréhensible",
      "Maintenance site internet entreprise sur la page maintenance",
      "Audit sécurité site WordPress sur la page audit",
      "Création site e-commerce TPE sur les pages création et boutique",
      "Site rapide et lisible sur téléphone",
    ],
  },
];
