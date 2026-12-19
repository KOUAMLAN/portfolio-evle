export type Realisation = {
  id: string;
  title: string;
  audience: string;
  paragraphs: string[];
  points: string[];
  result?: string;
};

export const REALISATIONS: Realisation[] = [
  {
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
  },
  {
    id: "artisan",
    title: "Un site pour un artisan qui doit être appelé depuis le téléphone",
    audience: "Artisan",
    paragraphs: [
      "Un artisan a besoin d’être trouvé, puis appelé. Le client lit le métier, vérifie la zone d’intervention, puis appelle ou demande un devis.",
      "Le site présente le métier, la ville, les prestations et la zone d’intervention. Il comprend un téléphone cliquable et un formulaire de demande de devis. Il s’affiche sur ordinateur, tablette et smartphone.",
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
    paragraphs: [
      "Un commerçant a besoin que le visiteur voie ce que le commerce propose, où il se trouve, et comment demander un renseignement ou une commande.",
      "Le site présente le commerce, les produits ou les prestations, et les horaires. Il comprend un téléphone visible et une demande de devis ou de commande. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Présentation du commerce",
      "Produits ou prestations",
      "Horaires et moyen de venir ou d’appeler",
      "Téléphone visible",
      "Demande de devis ou de commande",
      "Affichage ordinateur, tablette et smartphone",
      "Boutique à partir de 1 200 € si un catalogue est nécessaire",
    ],
  },
  {
    id: "restaurant",
    title: "Un site pour un restaurant qui veut des appels et des réservations",
    audience: "Restaurant",
    paragraphs: [
      "Un restaurant a besoin que le client voie la carte, les horaires, et le moyen de réserver ou d’appeler, surtout depuis un téléphone.",
      "Le site présente le lieu, la carte ou les formules, et les horaires. Il comprend un téléphone cliquable et une demande de réservation. Il s’affiche sur ordinateur, tablette et smartphone.",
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
    paragraphs: [
      "Un formateur a besoin que le visiteur comprenne la formation, le public et les dates, puis s’inscrive ou demande un renseignement.",
      "Le site présente une page par formation, avec le programme, le public et les dates. Il comprend un bouton d’inscription et un téléphone pour appeler. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Une page par formation",
      "Programme, public et dates",
      "Inscription ou demande de devis",
      "Téléphone pour appeler",
      "Affichage ordinateur, tablette et smartphone",
      "Plateforme de formation à partir de 1 290 €",
    ],
  },
  {
    id: "reprise",
    title: "Un site déjà en ligne qui doit ramener des appels",
    audience: "TPE ou PME avec un site existant",
    paragraphs: [
      "Le site est déjà en ligne, mais le téléphone est difficile à trouver, le formulaire ne se voit pas, ou la page est peu lisible sur mobile.",
      "La reprise remet le téléphone et le formulaire en évidence. Elle améliore les pages importantes. Le site reste lisible sur ordinateur, tablette et smartphone.",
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
