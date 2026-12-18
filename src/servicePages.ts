export type ServicePage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  points: string[];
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
      "Site de formation pour les formateurs : programmes, dates et inscription.",
    heading: "Plateformes de formation",
    intro:
      "EVLE-Création présente les formations d’un formateur ou d’un organisme : programme, public, dates et inscription.",
    points: [
      "Pages par formation",
      "Dates, modalités et public",
      "Formulaire d’inscription",
      "Lecture facile sur téléphone",
      "Espace apprenant plus avancé défini dans le devis",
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
