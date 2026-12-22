export type Projet12 = {
  id: string;
  numero: number;
  titre: string;
  scenario: string;
  href?: string;
  image?: string;
  imageAlt: string;
  fond: string;
  statut: string;
  source: string;
  disponible: boolean;
};

export const PROJETS_12: Projet12[] = [
  {
    id: "booki",
    numero: 1,
    titre: "Booki",
    scenario:
      "Page d’accueil d’une agence de voyage : rechercher un hébergement à Marseille, filtrer, puis parcourir les hébergements et les activités.",
    href: "/demos/projets/booki/index.html",
    image: "/demos/projets/booki/images/hebergements/fred-kleber.jpg",
    imageAlt: "Chambre d’hôtel présentée sur la page Booki",
    fond: "#F2F2F2",
    statut: "Projet de formation",
    source: "Code HTML et CSS fourni pour Booki",
    disponible: true,
  },
  {
    id: "ohmyfood",
    numero: 2,
    titre: "OhMyFood",
    scenario:
      "Site mobile first : découvrir des restaurants, ouvrir une carte, puis composer un menu avec les animations CSS du projet.",
    href: "/demos/projets/ohmyfood/index.html",
    image: "/demos/projets/ohmyfood/assets/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
    imageAlt: "Plat présenté sur une carte OhMyFood",
    fond: "#9356dc",
    statut: "Projet de formation",
    source: "Code HTML, CSS et Sass fourni pour OhMyFood",
    disponible: true,
  },
  {
    id: "print-it",
    numero: 3,
    titre: "Print it",
    scenario:
      "Site d’imprimerie : faire défiler le bandeau, lire la présentation, puis demander un devis.",
    href: "/demos/projets/print-it/index.html",
    image: "/demos/projets/print-it/assets/images/slideshow/slide1.jpg",
    imageAlt: "Visuel du bandeau Print it",
    fond: "#3396C0",
    statut: "Projet de formation",
    source: "Code HTML, CSS et JavaScript fourni pour Print it",
    disponible: true,
  },
  {
    id: "sophie-bluel",
    numero: 4,
    titre: "Sophie Bluel",
    scenario:
      "Portfolio d’architecte d’intérieur : voir la galerie, filtrer les travaux, se connecter, puis ajouter ou retirer un média.",
    href: "/demos/projets/sophie-bluel/index.html",
    image: "/demos/projets/sophie-bluel/assets/images/sophie-bluel.png",
    imageAlt: "Portrait présent sur le portfolio Sophie Bluel",
    fond: "#f8f4ee",
    statut: "Projet de formation",
    source: "Code front-end fourni pour Sophie Bluel",
    disponible: true,
  },
  {
    id: "kasa",
    numero: 5,
    titre: "Kasa",
    scenario:
      "Application de location : parcourir les logements, ouvrir une fiche, lire le descriptif et les équipements, puis consulter la page À propos.",
    href: "/demos/projets/kasa/index.html",
    image: "/image/projet-kasa.jpg",
    imageAlt: "Aperçu de l’application Kasa",
    fond: "#F6F6F6",
    statut: "Projet de formation",
    source: "Code React fourni pour Kasa",
    disponible: true,
  },
  {
    id: "nina-carducci",
    numero: 6,
    titre: "Nina Carducci",
    scenario:
      "Site de photographe : parcourir la galerie, lire les services, puis envoyer une demande depuis le formulaire de contact.",
    href: "/demos/projets/nina-carducci/index.html",
    image: "/demos/projets/nina-carducci/images/nina.png",
    imageAlt: "Portrait de Nina Carducci",
    fond: "#1a1a1a",
    statut: "Projet de formation",
    source: "Code optimisé fourni pour Nina Carducci",
    disponible: true,
  },
  {
    id: "724-events",
    numero: 7,
    titre: "724 Events",
    scenario:
      "Site d’événements : faire défiler les visuels, lire les services, consulter l’équipe et les réalisations, puis utiliser le formulaire.",
    href: "/demos/projets/724-events/index.html",
    image: "/demos/projets/724-events/images/evangeline-shaw-nwLTVwb7DbU-unsplash1.png",
    imageAlt: "Visuel du bandeau 724 Events",
    fond: "#f5f5f5",
    statut: "Projet de formation",
    source: "Code React fourni pour 724 Events",
    disponible: true,
  },
  {
    id: "nettoyage",
    numero: 8,
    titre: "Nettoyage",
    scenario:
      "Commande client déjà présentée sur ce site : un site pour présenter l’activité, les services et la zone, puis recevoir des appels et des devis. Le code source client d’origine n’a pas été fourni dans les dossiers des 12 projets.",
    href: "/demos/metiers/nettoyage/index.html",
    image: "/image/carte-nettoyage-reel.jpg",
    imageAlt: "Capture de l’exemple de site de nettoyage déjà publié",
    fond: "#eef6f4",
    statut: "Commande client",
    source: "Source client d’origine non fournie",
    disponible: true,
  },
  {
    id: "demarrer-formation",
    numero: 9,
    titre: "Démarrez formation",
    scenario:
      "Le code de ce projet n’est pas dans les sources fournies. Aucune page n’a été inventée.",
    href: "/demos/projets/demarrer-formation/index.html",
    imageAlt: "Source du projet Démarrez formation non fournie",
    fond: "#f7f7f8",
    statut: "Source non fournie",
    source: "Aucun fichier source trouvé",
    disponible: false,
  },
  {
    id: "riding-cities",
    numero: 10,
    titre: "Riding Cities",
    scenario:
      "Page de l’association : lire la mission, découvrir l’équipe, puis ouvrir les plannings des cours.",
    href: "/demos/projets/riding-cities/index.html",
    image: "/demos/projets/riding-cities/images/header.png",
    imageAlt: "Visuel d’en-tête Riding Cities",
    fond: "#111111",
    statut: "Projet de formation",
    source: "Code HTML et CSS fourni pour Riding Cities",
    disponible: true,
  },
  {
    id: "argent-bank",
    numero: 11,
    titre: "Argent Bank",
    scenario:
      "Application bancaire : ouvrir l’accueil, se connecter, consulter le profil, modifier le nom d’utilisateur, puis voir les comptes.",
    href: "/demos/projets/argent-bank/index.html",
    image: "/image/projet-argent.jpg",
    imageAlt: "Aperçu de l’application Argent Bank",
    fond: "#12002b",
    statut: "Projet de formation",
    source: "Code React fourni pour Argent Bank",
    disponible: true,
  },
  {
    id: "qwenta",
    numero: 12,
    titre: "Qwenta",
    scenario:
      "Projet Menu Maker : veille, spécifications techniques, Kanban et solution technique. Le code d’interface n’est pas dans les sources fournies.",
    href: "/demos/projets/qwenta/index.html",
    imageAlt: "Documents du projet Qwenta Menu Maker",
    fond: "#fff7ed",
    statut: "Projet de formation",
    source: "Documents PDF fournis, sans code d’interface",
    disponible: true,
  },
];
