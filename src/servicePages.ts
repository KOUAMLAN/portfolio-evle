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
    path: "/securite",
    title: "Sécurité des sites | EVLE-DEV",
    description:
      "Vérification du site, corrections, HTTPS et mises à jour pour les artisans, commerçants et TPE.",
    heading: "Sécurité du site",
    intro:
      "EVLE-DEV examine le site déjà en ligne : accès, formulaires, mises à jour et affichage. L’objectif est de corriger ce qui expose le site ou bloque les visiteurs, puis de proposer un suivi.",
    points: [
      "Contrôle des pages, des formulaires et des accès d’administration",
      "Vérification du HTTPS et des liens cassés",
      "Mises à jour adaptées à la plateforme existante",
      "Corrections des erreurs qui empêchent un appel ou un devis",
      "Compte rendu clair, sans promesse de sécurité absolue",
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance et abonnements | EVLE-DEV",
    description:
      "Abonnements de suivi : corrections, mises à jour et vérification du site après la mise en ligne.",
    heading: "Maintenance et abonnements",
    intro:
      "Après la mise en ligne, le site a besoin d’un suivi. Trois formules, toujours chiffrées sur devis selon la plateforme.",
    points: [
      "Essentiel : corrections signalées et vérification mensuelle des pages principales",
      "Régulier : mises à jour, petites modifications de contenu et contrôle du formulaire",
      "Prioritaire : intervention plus rapide et bilan des demandes reçues",
      "Sauvegardes selon ce que l’hébergeur permet réellement",
      "Aucun abonnement ne remplace un audit quand le site a un problème plus large",
    ],
  },
  {
    path: "/ecommerce",
    title: "Boutique en ligne | EVLE-DEV",
    description:
      "Sites catalogue et boutiques pour commerçants : fiches produits, mobile et demande de commande.",
    heading: "Sites catalogue et boutiques",
    intro:
      "EVLE-DEV prépare une boutique lisible sur téléphone : fiches produits, catégories et un parcours qui mène à la commande ou à la demande de devis. Le paiement en ligne se décide selon le projet, avec l’outil adapté.",
    points: [
      "Catalogue de produits ou de prestations",
      "Fiches claires, photos et prix",
      "Parcours mobile jusqu’à la commande ou au devis",
      "Paiement en ligne étudié au cas par cas",
      "Pages prévues pour le référencement des produits",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation | EVLE-DEV",
    description:
      "Pages de formation en ligne : programmes, inscriptions et contact pour les formateurs.",
    heading: "Formations en ligne",
    intro:
      "Pour un formateur ou un organisme, le site présente les formations, les dates et un formulaire d’inscription. L’espace apprenant plus avancé se définit dans le devis.",
    points: [
      "Présentation des formations et des publics",
      "Programmes, dates et modalités",
      "Inscription ou demande de renseignement",
      "Affichage mobile pour les personnes qui s’inscrivent depuis le téléphone",
      "Pages prévues pour être trouvées sur Google",
    ],
  },
  {
    path: "/referencement",
    title: "Référencement naturel SEO | EVLE-DEV",
    description:
      "Référencement des pages : titres, textes, mobile et visibilité locale pour les TPE.",
    heading: "Référencement naturel",
    intro:
      "Le référencement sert à faire arriver les bonnes personnes sur une page qui donne envie d’appeler ou de demander un devis. EVLE-DEV travaille les pages, les titres et le mobile.",
    points: [
      "Titres et descriptions compris par Google et par les clients",
      "Une intention claire par page : création, sécurité, boutique, formation ou suivi",
      "Textes utiles, sans empilement de mots-clés",
      "Site rapide et lisible sur téléphone",
      "Référencement local pour une zone d’intervention",
    ],
  },
];
