export type Realisation = {
  id: string;
  title: string;
  audience: string;
  paragraphs: string[];
  points: string[];
  result?: string;
  demoHref?: string;
  demoLabel?: string;
  image?: string;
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
    demoHref: "/demos/metiers/nettoyage/index.html",
    demoLabel: "Voir un exemple de site de nettoyage",
    image: "/demos/metiers/nettoyage/images/hebergements/reisetopia.jpg",
  },
  {
    id: "artisan",
    title: "Un site pour un artisan qui doit être appelé depuis le téléphone",
    audience: "Artisan",
    paragraphs: [
      "Un artisan a besoin d’être trouvé, puis appelé. Le visiteur dit d’abord son besoin, voit le travail, puis appelle ou demande un devis.",
      "Le site présente le métier, la ville, les prestations et la zone d’intervention. Il comprend un téléphone cliquable et un formulaire de demande de devis. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Choix du besoin : urgence, rénovation ou entretien",
      "Avant / après du travail",
      "Métier, ville et zone d’intervention",
      "Téléphone cliquable en haut de page",
      "Formulaire de demande de devis",
      "Site vitrine à partir de 500 €",
    ],
    demoHref: "/demos/metiers/artisan/index.html",
    demoLabel: "Voir un exemple de site artisan",
    image: "/demos/metiers/artisan/images/hebergements/fred-kleber.jpg",
  },
  {
    id: "commerce",
    title: "Un site pour un commerçant qui veut des demandes et des passages",
    audience: "Commerçant",
    paragraphs: [
      "Un commerçant a besoin que le visiteur voie ce que le commerce propose, où il se trouve, et comment demander un renseignement ou une commande.",
      "Le site présente le commerce, les produits ou les prestations, et les horaires. Le visiteur peut configurer sa demande, puis appeler. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Présentation du commerce",
      "Configuration de la demande avant le devis",
      "Horaires et moyen de venir ou d’appeler",
      "Téléphone visible",
      "Demande de devis ou de commande",
      "Boutique à partir de 1 200 € si un catalogue est nécessaire",
    ],
    demoHref: "/demos/metiers/commercant/index.html",
    demoLabel: "Voir un exemple de site commerçant",
    image: "/demos/metiers/commercant/assets/images/slideshow/slide1.jpg",
  },
  {
    id: "restaurant",
    title: "Un site pour un restaurant qui veut des appels et des réservations",
    audience: "Restaurant",
    paragraphs: [
      "Un restaurant a besoin que le client voie la carte, les horaires, et le moyen de réserver ou d’appeler, surtout depuis un téléphone.",
      "Le visiteur compose d’abord son repas, puis réserve ou appelle. Le site présente le lieu, la carte et les horaires. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Composition du repas avant la réservation",
      "Carte, formules ou plats principaux",
      "Horaires",
      "Téléphone cliquable",
      "Demande de réservation ou de renseignement",
      "Affichage ordinateur, tablette et smartphone",
    ],
    demoHref: "/demos/metiers/restaurant/index.html",
    demoLabel: "Voir un exemple de site restaurant",
    image: "/demos/metiers/restaurant/assets/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
  },
  {
    id: "formateur",
    title: "Une plateforme pour un formateur qui veut des inscriptions",
    audience: "Formateur",
    paragraphs: [
      "Un formateur a besoin que le visiteur comprenne la formation, le public et les dates, puis s’inscrive ou demande un renseignement.",
      "Le visiteur répond à deux questions. La plateforme lui montre la formation adaptée, le programme, les dates, l’inscription et l’espace de connexion. Elle s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Orientation en deux questions",
      "Une page par formation",
      "Programme, public et dates",
      "Inscription et connexion",
      "Téléphone pour appeler",
      "Plateforme de formation à partir de 1 290 €",
    ],
    demoHref: "/demos/metiers/formateur/index.html",
    demoLabel: "Voir la plateforme de formation",
    image: "/demos/metiers/formateur/assets/images/sophie-bluel.png",
  },
  {
    id: "photographe",
    title: "Un site pour un photographe qui veut des demandes de séance",
    audience: "Photographe",
    paragraphs: [
      "Un photographe a besoin que le visiteur prépare sa séance, voie le travail, puis appelle ou demande un renseignement.",
      "Le visiteur construit d’abord son brief. Le site présente la galerie et le moyen d’appeler. Il s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Brief de séance avant le contact",
      "Galerie",
      "Téléphone cliquable",
      "Demande de renseignement",
      "Diagnostic ciblé 150 € si le site actuel bloque les demandes",
    ],
    demoHref: "/demos/metiers/photographe/index.html",
    demoLabel: "Voir un exemple de site photographe",
    image: "/demos/metiers/photographe/images/nina.png",
  },
  {
    id: "catalogue",
    title: "Un catalogue pour une TPE qui veut des demandes sur ses fiches",
    audience: "TPE avec un catalogue",
    paragraphs: [
      "Une TPE a besoin que le client trouve une fiche, compare, puis appelle ou demande un devis.",
      "Le visiteur filtre les fiches, compare deux choix, puis appelle. Le catalogue s’affiche sur ordinateur, tablette et smartphone.",
    ],
    points: [
      "Filtres des fiches",
      "Comparaison de deux fiches",
      "Téléphone visible",
      "Demande de devis",
      "Boutique à partir de 1 200 €",
    ],
    demoHref: "/demos/metiers/catalogue/index.html",
    demoLabel: "Voir un exemple de catalogue",
    image: "/demos/metiers/catalogue/images/home-banner.webp",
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
      "Avant / après de la visibilité du téléphone",
      "Téléphone et formulaire remis en évidence",
      "Amélioration mobile des pages importantes",
      "Reprise 250 €",
      "Diagnostic ciblé 150 € si vous voulez d’abord voir ce qui bloque",
    ],
    demoHref: "/demos/metiers/reprise/index.html",
    demoLabel: "Voir un exemple de reprise de site",
    image: "/demos/metiers/reprise/images/hall-expo.png",
  },
];
