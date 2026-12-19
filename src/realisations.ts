export type Realisation = {
  id: string;
  title: string;
  audience: string;
  kind: "reel" | "exemple";
  paragraphs: string[];
  points: string[];
  result?: string;
};

export const CLEANING_CASE: Realisation = {
  id: "nettoyage",
  title: "Un site pour aider une entreprise de nettoyage à recevoir des appels",
  audience: "Entreprise de nettoyage",
  kind: "reel",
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
    title: "Un site pour un artisan qui doit être appelé depuis le téléphone",
    audience: "Artisan",
    kind: "exemple",
    paragraphs: [
      "Un client cherche un artisan, lit le métier, vérifie la zone, puis appelle ou demande un devis. Le site doit rendre ces trois étapes visibles tout de suite.",
      "Exemple concret de contenu : page d’accueil avec le métier et la ville, page des prestations, zone d’intervention, téléphone cliquable et formulaire de devis.",
    ],
    points: [
      "Métier, ville et zone d’intervention",
      "Liste des prestations",
      "Téléphone cliquable en haut de page",
      "Formulaire de demande de devis",
      "Lecture claire sur ordinateur, tablette et smartphone",
      "Site vitrine à partir de 500 €",
    ],
  },
  {
    id: "commerce",
    title: "Un site pour un commerçant qui veut des demandes et des passages",
    audience: "Commerçant",
    kind: "exemple",
    paragraphs: [
      "Le visiteur doit voir ce que le commerce propose, où il se trouve, et comment demander un renseignement ou une commande.",
      "Exemple concret de contenu : présentation du commerce, produits ou prestations, horaires, téléphone visible, et demande de devis ou de commande.",
    ],
    points: [
      "Présentation du commerce",
      "Produits ou prestations",
      "Horaires et moyen de venir ou d’appeler",
      "Téléphone visible",
      "Demande de devis ou de commande",
      "Boutique à partir de 1 200 € si un catalogue est nécessaire",
    ],
  },
  {
    id: "restaurant",
    title: "Un site pour un restaurant qui veut des appels et des réservations",
    audience: "Restaurant",
    kind: "exemple",
    paragraphs: [
      "Le client veut voir la carte, les horaires et le moyen de réserver ou d’appeler, surtout depuis un téléphone.",
      "Exemple concret de contenu : présentation du lieu, carte ou formules, horaires, téléphone cliquable et demande de réservation.",
    ],
    points: [
      "Présentation du restaurant",
      "Carte, formules ou plats principaux",
      "Horaires",
      "Téléphone cliquable",
      "Demande de réservation ou de renseignement",
      "Affichage ordinateur, tablette et smartphone",
    ],
  },
  {
    id: "formateur",
    title: "Un site pour un formateur qui veut des inscriptions",
    audience: "Formateur",
    kind: "exemple",
    paragraphs: [
      "Le visiteur doit comprendre la formation, le public, les dates, puis s’inscrire ou demander un renseignement.",
      "Exemple concret de contenu : une page par formation, programme, public, dates, bouton d’inscription et téléphone pour appeler.",
    ],
    points: [
      "Une page par formation",
      "Programme, public et dates",
      "Inscription ou demande de devis",
      "Téléphone pour appeler",
      "Lecture claire sur téléphone",
      "Plateforme de formation à partir de 1 290 €",
    ],
  },
  {
    id: "reprise",
    title: "Un site déjà en ligne qui doit ramener des appels",
    audience: "TPE ou PME avec un site existant",
    kind: "exemple",
    paragraphs: [
      "Le site existe, mais le téléphone est difficile à trouver, le formulaire ne se voit pas, ou la page est peu lisible sur mobile.",
      "Exemple concret d’intervention : lecture du site, correction de ce qui bloque l’appel ou le devis, et amélioration des pages importantes sur téléphone.",
    ],
    points: [
      "Lecture du site actuel et des accès disponibles",
      "Téléphone et formulaire remis en évidence",
      "Amélioration mobile des pages importantes",
      "Reprise 250 €",
      "Diagnostic ciblé 150 € si vous voulez d’abord voir ce qui bloque",
    ],
  },
];
