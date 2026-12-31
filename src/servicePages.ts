export type ServicePage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  intro?: string;
  points: string[];
  sections?: { heading: string; text: string }[];
  closingSections?: { heading: string; text: string }[];
  image?: string;
  imageAlt?: string;
  offerTitle?: string;
  offerPrice?: string;
  delay?: string;
  delivered?: string;
  extra?: string;
  stepsHeading?: string;
  steps?: string[];
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    path: "/creation",
    title: "Création de site internet | EVLE-Création",
    description:
      "Création d’un site vitrine pour une TPE ou une PME : pages de l’activité, téléphone et formulaire. À partir de 500 € TTC.",
    heading: "Création de site internet",
    intro: "Présenter l’activité, puis appeler ou demander un devis.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Pages, téléphone et formulaire.",
    extra: "Supplément : pages en plus, textes, photos, boutique, ou contenus non fournis. Hébergement et nom de domaine non inclus, sauf s’ils figurent au devis.",
    stepsHeading: "Étapes",
    steps: [
      "Devis, puis textes, photos et accès",
      "Pages, téléphone et formulaire",
      "Mise en ligne après validation",
    ],
    points: [],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise de site à 250 € TTC pour une TPE : appels, mobile, formulaire, HTTPS, accès, pages altérées. WordPress, Wix ou Shopify, selon les accès.",
    heading: "Reprise de sites existants",
    intro: "Corriger les appels, le mobile et le formulaire.",
    offerTitle: "Reprise",
    offerPrice: "250 € TTC",
    delay: "Délai : dans le devis, après lecture du site et des accès.",
    delivered: "Site corrigé sur le périmètre convenu.",
    extra: "Supplément : refonte complète, fonctions hors périmètre, ou accès impossibles.",
    points: [
      "Appels, mobile et formulaire",
      "WordPress, Wix ou Shopify, selon les accès",
    ],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Indiquez l’adresse du site et les accès disponibles dans le formulaire ci-dessous.",
      },
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance site internet entreprise | EVLE-Création",
    description:
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME. À partir de 49 € TTC par mois.",
    heading: "Maintenance site internet entreprise",
    intro: "Suivi du site après la mise en ligne.",
    offerTitle: "Maintenance",
    offerPrice: "À partir de 49 € TTC / mois",
    delay: "Délai : selon la formule du devis.",
    delivered: "Pages, corrections et petites mises à jour.",
    extra: "Supplément : nouvelles pages hors formule, ou intervention hors suivi.",
    points: [
      "Suivi essentiel, régulier ou prioritaire, chiffré sur devis",
      "Sauvegardes selon ce que l’hébergeur permet",
    ],
  },
  {
    path: "/securite",
    title: "Diagnostic ciblé 150 € TTC | EVLE-Création",
    description:
      "Diagnostic ciblé à 150 € TTC : voir pourquoi le site n’attire pas d’appels, avec la liste de ce qui est inclus et exclu.",
    heading: "Diagnostic ciblé",
    intro: "Voir ce qui bloque les appels, puis lister les corrections.",
    offerTitle: "Diagnostic ciblé",
    offerPrice: "150 € TTC",
    delay: "Délai : après l’adresse du site et les accès utiles.",
    delivered: "Liste des corrections, puis un échange.",
    extra: "Les corrections sont chiffrées ensuite, dans un devis séparé.",
    points: [
      "Parcours appel et devis",
      "Accès, formulaires et HTTPS",
      "Corrections chiffrées ensuite",
    ],
  },
  {
    path: "/ecommerce",
    title: "création de site e-commerce | EVLE-Création",
    description:
      "Boutique en ligne pour une TPE à partir de 1 200 € TTC : catalogue, fiches, et parcours de commande ou de devis. Paiement en ligne seulement s’il figure au devis.",
    heading: "création de site e-commerce",
    intro: "Catalogue, puis commande ou devis.",
    image: "/image/accueil-ecommerce.webp",
    imageAlt: "Étal de fruits et légumes dans un commerce",
    offerTitle: "Boutique",
    offerPrice: "À partir de 1 200 € TTC",
    delay: "Délai : dans le devis, après les fiches, les photos et les accès.",
    delivered: "Catalogue, fiches, commande ou devis.",
    extra: "Paiement en ligne seulement s’il figure au devis. Supplément : fiches, photos ou stock.",
    points: [],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Indiquez les produits et le nombre de fiches dans le formulaire ci-dessous.",
      },
    ],
  },
  {
    path: "/site-internet-artisan",
    title: "site internet artisan | EVLE-Création",
    description:
      "site internet artisan : présenter le métier, la zone et le téléphone, pour être appelé depuis le mobile. Site vitrine à partir de 500 € TTC.",
    heading: "site internet artisan",
    intro: "Métier, zone, puis appel ou devis.",
    image: "/image/carte-artisan-reel.webp",
    imageAlt: "Électricien en intervention sur un tableau électrique",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Pages du métier, téléphone et formulaire.",
    extra: "Supplément : pages en plus, photos, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Prestations lisibles sur téléphone",
      "Téléphone cliquable et formulaire de devis",
    ],
  },
  {
    path: "/refonte-de-site-internet",
    title: "refonte de site internet | EVLE-Création",
    description:
      "refonte de site internet : reprendre un site existant pour remettre l’activité, le téléphone et le formulaire en évidence. Reprise à 250 € TTC si le périmètre le permet.",
    heading: "refonte de site internet",
    intro: "Reprise à 250 € TTC si le périmètre le permet. Sinon, refonte sur devis.",
    image: "/image/reprise-avant-apres.webp",
    imageAlt: "Écran de téléphone avant et après la reprise d’un site",
    offerTitle: "Reprise ou refonte",
    offerPrice: "Reprise 250 € TTC · refonte sur devis",
    delay: "Délai : dans le devis, après lecture du site et des accès.",
    delivered: "Site repris ou refondu selon le devis.",
    extra: "Supplément : nouvelles pages, boutique, ou contenus à créer.",
    points: [
      "Téléphone et formulaire remis en évidence",
      "Pages importantes lisibles sur mobile",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation en ligne | EVLE-Création",
    description:
      "Plateforme de formation en ligne pour formateurs et organismes : programmes, dates, public et inscription. À partir de 1 290 € TTC. Distincte du site formateur à partir de 500 € TTC.",
    heading: "Plateforme de formation en ligne",
    intro: "Programmes, dates, puis inscription ou devis.",
    offerTitle: "Plateforme de formation",
    offerPrice: "À partir de 1 290 € TTC",
    delay: "Délai : dans le devis, après les programmes et les dates.",
    delivered: "Programmes, dates et inscription.",
    extra: "Espace apprenant, paiement ou replay : seulement s’ils figurent au devis.",
    points: [
      "Une page par formation : programme, public et modalité",
      "Dates des sessions, selon le projet",
      "Inscription ou demande de renseignement",
    ],
  },
  {
    path: "/creation-de-site-internet-la-charite-sur-loire",
    title: "Création de site internet à La Charité-sur-Loire et dans la Nièvre (58) | EVLE-Création",
    description:
      "Création de site internet à La Charité-sur-Loire et dans la Nièvre (58), et à distance partout en France. Site vitrine à partir de 500 € TTC.",
    heading: "Création de site internet à La Charité-sur-Loire et dans la Nièvre (58)",
    intro:
      "Je suis basé à La Charité-sur-Loire. Je crée des sites pour la Nièvre et pour toute la France, à distance.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Pages, téléphone et formulaire.",
    extra: "Supplément : pages en plus, textes, photos, boutique, ou contenus non fournis. Hébergement et nom de domaine non inclus, sauf s’ils figurent au devis.",
    stepsHeading: "Étapes",
    steps: [
      "Appel ou devis, puis textes, photos et accès",
      "Pages, téléphone et formulaire",
      "Mise en ligne après validation",
    ],
    sections: [
      {
        heading: "Villes et secteur",
        text: "J’interviens à La Charité-sur-Loire, à Nevers, à Cosne-Cours-sur-Loire, à Pouilly-sur-Loire et dans la Nièvre. Je travaille aussi à distance, partout en France.",
      },
      {
        heading: "Ce que le site doit permettre",
        text: "Comprendre l’activité, puis appeler ou demander un devis. Vitrine dès 500 € TTC.",
      },
    ],
    points: [
      "Création de site internet à La Charité-sur-Loire",
      "Nièvre : Nevers, Cosne-Cours-sur-Loire, Pouilly-sur-Loire",
      "Clients partout en France, à distance",
      "Téléphone cliquable et formulaire de devis",
    ],
  },
  {
    path: "/referencement",
    title: "Référencement site TPE | EVLE-Création",
    description:
      "Référencement pour TPE : pages claires, titres compréhensibles et parcours jusqu’à l’appel ou au devis. Tarif et délai indiqués dans le devis. Pas de publicité payante ni de position Google garantie.",
    heading: "Référencement",
    intro: "Pages claires jusqu’à l’appel ou au devis. Tarif dans le devis.",
    offerTitle: "Référencement",
    offerPrice: "Sur devis",
    delay: "Délai : dans le devis, après lecture du site.",
    delivered: "Pages claires jusqu’à l’appel ou au devis.",
    extra: "Supplément : pages en plus, textes, ou suivi, seulement s’ils figurent au devis.",
    points: [
      "Un sujet par page",
      "Site lisible sur téléphone",
      "Référencement local si besoin",
    ],
  },
  {
    path: "/webdesigner",
    title: "développement de site internet pour votre commerce | EVLE-Création Pro",
    description:
      "EVLE-Création, webdesigner à La Charité-sur-Loire : création de site internet et développement de site internet pour commerçants.",
    heading: "Webdesigner pour commerçants",
    intro: "Présenter le commerce, puis appeler ou demander un devis.",
    image: "/image/accueil-site-web.webp",
    imageAlt: "Mains utilisant un ordinateur portable",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Site, téléphone et formulaire.",
    extra: "Supplément : pages en plus, photos, ou contenus non fournis.",
    points: [],
  },
  {
    path: "/creation-de-site-internet-pour-artisans",
    title: "Création de site internet pour artisans",
    description:
      "Site pour artisan : métier, ville, zone d’intervention, téléphone visible pendant le chantier, et demande de devis. Site vitrine à partir de 500 € TTC.",
    heading: "Création de site internet pour artisans",
    intro: "Métier, zone, puis appel, même pendant un chantier.",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Pages du métier, téléphone et formulaire.",
    extra: "Supplément : pages en plus, photos de chantier, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Téléphone visible pendant une intervention",
      "Formulaire pour décrire le besoin",
    ],
  },
  {
    path: "/site-internet-commercant",
    title: "Création de site internet pour commerçants | EVLE-Création",
    description:
      "Création de site internet pour commerçants : site vitrine adapté au mobile. Site vitrine à partir de 500 € TTC.",
    heading: "Création de site internet pour commerçants",
    intro: "Commerce, horaires, puis appel ou devis.",
    offerTitle: "Site vitrine commerçant",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les textes, les photos et les accès.",
    delivered: "Pages du commerce, téléphone et formulaire.",
    extra: "Supplément : catalogue, pages en plus, photos, ou contenus non fournis.",
    image: "/image/accueil-site-vitrine.webp",
    imageAlt: "Intérieur d’un commerce avec des vêtements en rayon",
    points: [
      "Commerce, produits ou prestations",
      "Horaires et moyen d’appeler",
      "Demande de devis ou de renseignement",
    ],
  },
  {
    path: "/demos/page-de-commande",
    title: "Démonstration d’une page de commande | EVLE-Création",
    description:
      "Démonstration d’une page de commande de plats dans la Nièvre. Cette page n’est pas l’offre de création de site internet pour commerçants.",
    heading: "Démonstration d’une page de commande",
    intro: "Démonstration de commande. Ce n’est pas l’offre commerçants.",
    points: [
      "Démonstration, distincte de l’offre commerçants",
      "Retrait ou livraison dans la Nièvre",
    ],
  },
  {
    path: "/creation-de-site-internet-pour-formateurs",
    title: "Création de site internet pour formateurs",
    description:
      "Site formateur de présentation à partir de 500 € TTC. Plateforme de formation en ligne à partir de 1 290 € TTC. Espace apprenant, paiement et replay seulement s’ils figurent au devis.",
    heading: "Création de site internet pour formateurs",
    intro: "Site de présentation dès 500 € TTC. Plateforme dès 1 290 € TTC.",
    offerTitle: "Site formateur",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : dans le devis, après les programmes et les dates.",
    delivered: "Formations, dates et contact.",
    extra: "Plateforme de formation : autre prestation, à partir de 1 290 € TTC. Espace apprenant, paiement ou replay : seulement s’ils figurent au devis.",
    points: [
      "Formations, public et dates lisibles",
      "Inscription ou demande de renseignement",
    ],
    sections: [
      {
        heading: "Site formateur ou plateforme de formation",
        text: "Le site présente l’activité. La plateforme ajoute programmes, dates et inscription.",
      },
    ],
  },
  {
    path: "/tarifs",
    title: "Tarifs | EVLE-Création",
    description:
      "Tarifs EVLE-Création TTC : site vitrine à partir de 500 € TTC, boutique à partir de 1 200 € TTC, reprise 250 € TTC, diagnostic 150 € TTC.",
    heading: "Tarifs",
    intro: "Prix TTC. Délai et suppléments dans le devis.",
    points: [
      "Site vitrine, y compris site formateur : à partir de 500 € TTC",
      "Boutique : à partir de 1 200 € TTC",
      "Reprise : 250 € TTC",
      "Diagnostic ciblé : 150 € TTC",
      "Maintenance : à partir de 49 € TTC / mois",
      "Plateforme de formation en ligne : à partir de 1 290 € TTC",
    ],
  },
  {
    path: "/avis",
    title: "Avis clients et coordonnées | EVLE-Création",
    description:
      "Avis Google d’EVLE-Création : note 5,0 sur 5, 3 avis sur la fiche Evle-Créations, liée au site evle-dev.fr.",
    heading: "Avis clients et coordonnées",
    intro: "Coordonnées et avis Google.",
    points: [
      "Téléphone 07 46 19 64 09",
      "E-mail williams@evle-dev.fr",
      "Site evle-dev.fr",
      "Basé à La Charité-sur-Loire. Travail possible à distance, en France.",
      "Horaires : ouvert 24h/24, tous les jours.",
    ],
    sections: [
      {
        heading: "Avis Google",
        text: "Note 5,0 sur 5, 3 avis Google.\n\nDylan : Une personne qui maîtrise parfaitement son domaine, et cela se ressent clairement dans la qualité des sites qu’elle réalise. Un vrai professionnalisme, un travail soigné et un résultat à la hauteur des attentes. Je recommande vivement ! Cela fait plaisir d’être en relation avec une personne humaine et passionné\n\nYan Fabrice Nyimgnia nyaheu : Création des meubles maison\n\nLuc Antoine : Top",
      },
      {
        heading: "Lire ou laisser un avis",
        text: "<a href=\"https://maps.google.com/maps?cid=15145187194798551573\">Lire les avis sur Google</a>.",
      },
    ],
  },
  {
    path: "/questions",
    title: "Questions fréquentes | EVLE-Création",
    description:
      "Réponses sur les services EVLE-Création, le public visé, les tarifs, les démonstrations et le contact.",
    heading: "Questions fréquentes",
    intro: "Les réponses utiles avant d’appeler ou de demander un devis.",
    points: [],
    sections: [
      {
        heading: "Quels types de sites conçoit EVLE-Création ?",
        text: "Sites vitrines, boutiques en ligne, reprises de sites et sites de formation, y compris les plateformes de formation.",
      },
      {
        heading: "Que propose EVLE-Création ?",
        text: "Sites vitrines, boutiques, reprise, maintenance, référencement, diagnostic et formation. Chaque prestation a sa page.",
      },
      {
        heading: "À qui s’adresse ce travail ?",
        text: "Artisans, commerçants, formateurs et petites entreprises.",
      },
      {
        heading: "Combien coûte un site ?",
        text: "Vitrine dès 500 € TTC. Boutique dès 1 200 € TTC. Reprise 250 € TTC. Détail sur la page Tarifs.",
      },
      {
        heading: "Quelle est la différence entre un site livré et une démonstration ?",
        text: "Un site livré est une réalisation. Une démonstration montre un parcours possible.",
      },
      {
        heading: "Comment vous contacter ?",
        text: "Téléphone 07 46 19 64 09, e-mail williams@evle-dev.fr, ou formulaire de devis.",
      },
      {
        heading: "Où lire les avis clients ?",
        text: "Sur la page <a href=\"/avis/\">Avis clients</a>.",
      },
      {
        heading: "Travaillez-vous seulement à La Charité-sur-Loire ?",
        text: "Je suis basé à La Charité-sur-Loire. J’accompagne des clients dans la Nièvre et partout en France. <a href=\"/creation-de-site-internet-la-charite-sur-loire/\">Page locale</a>.",
      },
    ],
  },
  {
    path: "/confidentialite",
    title: "Confidentialité | EVLE-Création",
    description:
      "Politique de confidentialité d’EVLE-Création : données des formulaires, cookies, mesure d’audience et droits des personnes.",
    heading: "Politique de confidentialité",
    intro:
      "Cette page indique quelles données le site evle-dev.fr traite, pourquoi, et comment exercer vos droits.",
    points: [],
  },
  {
    path: "/mentions-legales",
    title: "Mentions légales | EVLE-Création",
    description:
      "Mentions légales d’EVLE-Création : éditeur, SIRET, adresse de l’entreprise, contact, directeur de la publication, hébergeur et données personnelles.",
    heading: "Mentions légales",
    intro:
      "Cette page indique qui édite le site evle-dev.fr, comment le joindre, et qui l’héberge.",
    points: [],
  },
];
