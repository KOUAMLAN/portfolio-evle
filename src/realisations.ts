export type Realisation = {
  id: string;
  title: string;
  audience: string;
  paragraphs: string[];
  points: string[];
  result?: string;
};

export const CLEANING_CASE: Realisation = {
  id: "nettoyage",
  title: "Un site pour aider une entreprise de nettoyage à recevoir des appels",
  audience: "Entreprise de nettoyage",
  paragraphs: [
    "Cette entreprise de nettoyage n’avait pas encore de site. Je lui ai créé un site clair pour présenter son activité, ses services et sa zone d’intervention.",
    "Le site comprend un téléphone cliquable et un formulaire de demande de devis. Il s’affiche sur ordinateur, tablette et smartphone.",
  ],
  points: [
    "Présentation de l’activité",
    "Services de nettoyage",
    "Zone d’intervention",
    "Téléphone cliquable",
    "Formulaire de demande de devis",
    "Affichage ordinateur, tablette et smartphone",
  ],
  result: "Résultat : depuis la mise en ligne, le site lui a apporté des appels.",
};

export const ACTIVITY_CASES: Realisation[] = [
  {
    id: "artisan",
    title: "Un site pour un artisan qui veut être appelé",
    audience: "Artisan",
    paragraphs: [
      "Le visiteur doit comprendre le métier, la zone et le moyen de demander un devis, même depuis un téléphone.",
    ],
    points: [
      "Activité et prestations",
      "Zone d’intervention",
      "Téléphone cliquable",
      "Formulaire de demande de devis",
      "Site vitrine à partir de 500 €",
    ],
  },
  {
    id: "commerce",
    title: "Un site pour un commerçant qui veut des demandes",
    audience: "Commerçant",
    paragraphs: [
      "Le client doit voir l’offre, les horaires ou le catalogue, puis appeler ou demander un devis sans chercher le contact.",
    ],
    points: [
      "Présentation du commerce",
      "Produits ou prestations",
      "Téléphone visible",
      "Demande de devis ou de commande",
      "Boutique à partir de 1 200 € si un catalogue est nécessaire",
    ],
  },
  {
    id: "formateur",
    title: "Un site pour un formateur qui veut des inscriptions",
    audience: "Formateur",
    paragraphs: [
      "Le visiteur doit lire le programme, le public et les dates, puis s’inscrire ou demander un renseignement.",
    ],
    points: [
      "Une page par formation",
      "Programme, public et dates",
      "Inscription ou demande de devis",
      "Téléphone pour appeler",
      "Plateforme de formation à partir de 1 290 €",
    ],
  },
  {
    id: "reprise",
    title: "Un site déjà en ligne qui doit ramener des appels",
    audience: "TPE ou PME avec un site existant",
    paragraphs: [
      "Si le site existe déjà, on reprend ce qui bloque les contacts : affichage mobile, téléphone, formulaire ou pages importantes.",
    ],
    points: [
      "Lecture du site actuel",
      "Corrections qui bloquent appels ou devis",
      "Amélioration mobile des pages importantes",
      "Reprise 250 €",
      "Diagnostic ciblé 150 € si vous voulez d’abord voir ce qui bloque",
    ],
  },
];
