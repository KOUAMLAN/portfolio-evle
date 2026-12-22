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
      "Création d’un site vitrine pour une TPE ou une PME : pages de l’activité, téléphone et formulaire. À partir de 500 €. Le délai dépend du devis et des contenus fournis.",
    heading: "Création de site internet",
    intro:
      "Cette page présente la création d’un site vitrine pour une petite entreprise qui doit expliquer son activité et recevoir des contacts. Ce n’est ni la page métier des artisans, ni la boutique en ligne.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : pages en plus, textes à rédiger, photos professionnelles, boutique, ou contenus non fournis.",
    stepsHeading: "Étapes jusqu’à la mise en ligne",
    steps: [
      "Échange sur l’activité et les pages utiles.",
      "Réception des textes, des photos et des accès.",
      "Construction du site, puis relecture sur ordinateur et téléphone.",
      "Corrections demandées, puis votre validation.",
      "Mise en ligne du site après votre accord. Le délai dépend du devis et des éléments fournis.",
    ],
    points: [
      "Pages de l’activité, des services et de la zone",
      "Téléphone cliquable et formulaire de devis",
      "Affichage ordinateur, tablette et smartphone",
      "Mise en ligne après votre validation",
    ],
    sections: [
      {
        heading: "Besoin d’une petite entreprise",
        text: "Une TPE a souvent besoin d’un site simple : qui elle est, ce qu’elle propose, où elle intervient, et comment la joindre. Le visiteur doit pouvoir appeler ou envoyer une demande sans chercher le numéro.",
      },
      {
        heading: "Ce qui est inclus à partir de 500 €",
        text: "Les pages convenues, le téléphone cliquable, le formulaire de devis, et un affichage lisible sur ordinateur, tablette et smartphone. La mise en ligne se fait après votre validation.",
      },
      {
        heading: "Ce qui coûte en plus",
        text: "Les pages supplémentaires, la rédaction des textes, les photos professionnelles, une boutique, la maintenance mensuelle et la publicité payante ne sont pas dans le prix de départ. Le devis indique le montant exact.",
      },
      {
        heading: "Délai et remise",
        text: "Le délai est indiqué dans le devis, après réception des textes, des photos et des accès. Le client reçoit le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
      },
      {
        heading: "Exemples autorisés",
        text: "Un site a été livré pour une entreprise de nettoyage : activité, services, zone, téléphone cliquable et formulaire de devis. L’adresse de ce site client n’est pas publiée. Le site EVLE-Création est le projet interne, ouvert au public, avec les services, les tarifs et le formulaire.",
      },
    ],
    closingSections: [
      {
        heading: "Combien coûte un site vitrine ?",
        text: "À partir de 500 €. Le devis fixe le montant selon les pages et les contenus fournis.",
      },
      {
        heading: "Quand le site est-il mis en ligne ?",
        text: "Après réception des textes, des photos et des accès, puis après votre validation. Le délai est écrit dans le devis.",
      },
      {
        heading: "Une boutique est-elle comprise dans ce prix ?",
        text: "Non. Un site vitrine n’inclut ni catalogue de vente ni paiement en ligne. Une boutique commence à partir de 1 200 €, sur la page e-commerce.",
      },
      {
        heading: "Parlons de votre projet",
        text: "Pour créer le site d’une petite entreprise, appelez EVLE-Création au 07 46 19 64 09, ou décrivez l’activité dans le formulaire de devis ci-dessous.",
      },
    ],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise de site à 250 € pour une TPE : appels, mobile, formulaire, HTTPS, accès, pages altérées. WordPress, Wix ou Shopify, selon les accès.",
    heading: "Reprise de sites existants",
    intro:
      "Un site déjà en ligne peut cesser d’apporter des appels. EVLE-Création reprend le site existant pour traiter ces blocages, sur WordPress, Wix, Shopify ou un outil d’IA, sous réserve d’accès. La reprise est à 250 €.",
    offerTitle: "Reprise",
    offerPrice: "250 €",
    delay: "Délai indicatif : indiqué dans le devis, après lecture du site et réception des accès disponibles.",
    delivered: "Remis au client : le site corrigé sur le périmètre convenu, avec le téléphone, le formulaire et les pages importantes plus utilisables.",
    extra: "Supplément possible : refonte complète, nouvelles fonctions hors périmètre, ou intervention impossible faute d’accès.",
    points: [
      "Lecture du site actuel, du parcours d’appel et des accès disponibles",
      "WordPress, Wix, Shopify ou outil d’IA, seulement si la plateforme le permet",
      "Correction de ce qui empêche d’appeler, d’écrire ou de lire le site sur mobile",
      "Contrôle du HTTPS, du contenu mixte et des pages visiblement altérées, selon les accès",
    ],
    sections: [
      {
        heading: "Ce que la reprise traite",
        text: "Téléphone peu visible, affichage mobile cassé, formulaire qui ne part pas, HTTPS, accès perdus, pages altérées ou trop lentes. Le périmètre exact dépend des accès fournis.",
      },
    ],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Pour faire relire un site qui n’apporte plus d’appels, appelez EVLE-Création au 07 46 19 64 09, ou décrivez le site dans le formulaire de devis ci-dessous. Indiquez l’adresse du site et, si vous les avez, les accès disponibles.",
      },
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance site internet entreprise | EVLE-Création",
    description:
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME. À partir de 49 € par mois.",
    heading: "Maintenance site internet entreprise",
    intro:
      "La maintenance site internet entreprise garde le site utile après la mise en ligne : pages, formulaire, mises à jour et petites modifications.",
    offerTitle: "Maintenance",
    offerPrice: "À partir de 49 € / mois",
    delay: "Délai indicatif : selon la formule choisie dans le devis.",
    delivered: "Remis au client : le suivi des pages, les corrections signalées et les petites mises à jour prévues.",
    extra: "Supplément possible : nouvelles pages hors formule, ou intervention hors suivi.",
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
    heading: "Diagnostic ciblé",
    intro:
      "Le diagnostic ciblé sert à voir ce qui bloque les appels et les devis. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue.",
    offerTitle: "Diagnostic ciblé",
    offerPrice: "150 €",
    delay: "Délai indicatif : indiqué après réception de l’adresse du site et des accès utiles.",
    delivered: "Remis au client : la liste des corrections, puis un échange pour ouvrir le contact.",
    extra: "Supplément possible : les corrections elles-mêmes, chiffrées ensuite dans un devis séparé.",
    points: [
      "Lecture du site pour ouvrir le contact",
      "Inclus : contrôle des accès, des formulaires et du HTTPS",
      "Inclus : lecture du parcours appel, devis, réservation ou vente",
      "Inclus : liste des corrections, puis devis",
      "Non inclus : les corrections, la refonte et toute promesse de sécurité absolue",
    ],
  },
  {
    path: "/ecommerce",
    title: "création de site e-commerce | EVLE-Création",
    description:
      "Boutique en ligne pour une TPE à partir de 1 200 € : fiches, parcours de commande ou de devis, gestion des produits. Le paiement en ligne n’est pas inclus sauf s’il figure au devis.",
    heading: "création de site e-commerce",
    intro:
      "Cette page concerne la boutique : fiches produits ou prestations, parcours jusqu’à la commande ou au devis, et gestion du catalogue. Ce n’est pas un site vitrine.",
    image: "/image/accueil-ecommerce.jpg",
    imageAlt: "Commerçante préparant un colis de produits",
    offerTitle: "Boutique",
    offerPrice: "À partir de 1 200 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des fiches, des photos et des accès.",
    delivered: "Remis au client : le catalogue en ligne, les fiches convenues, le téléphone et la demande de commande ou de devis.",
    extra: "Supplément possible : fiches en plus, photos produits, stock avancé. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
    points: [
      "Ce qui est inclus : catalogue, fiches convenues, téléphone et demande de commande ou de devis",
      "Parcours d’achat : ouvrir une fiche, puis demander une commande ou un devis, ou appeler",
      "Paiements : le paiement en ligne n’est pas inclus, sauf s’il figure au devis",
      "Gestion des produits : fiches mises en ligne selon les contenus fournis",
      "Options de devis : commande, devis avant la vente, ou paiement en ligne seulement s’il est écrit au devis",
    ],
    sections: [
      {
        heading: "Ce qui est inclus",
        text: "À partir de 1 200 €, la boutique comprend le catalogue, les fiches convenues, une lecture claire sur téléphone, le téléphone visible, et une demande de commande ou de devis. Le nombre de fiches est fixé dans le devis.",
      },
      {
        heading: "Parcours d’achat",
        text: "Le visiteur ouvre une fiche, lit le produit ou la prestation, puis envoie une demande de commande ou de devis, ou appelle. Sans paiement en ligne, la vente se conclut ensuite par téléphone, e-mail ou devis.",
      },
      {
        heading: "Paiements",
        text: "Le paiement en ligne n’est pas inclus, sauf s’il figure au devis. Aucun moyen de paiement n’est ajouté sans cette mention écrite.",
      },
      {
        heading: "Gestion des produits",
        text: "Les fiches prévues au devis sont mises en ligne avec le nom, le descriptif et le prix ou la mention sur devis, selon ce que vous fournissez. Ajouter des fiches, des photos produits ou un stock avancé se chiffre à part. Une mise à jour plus tard du catalogue peut être demandée dans un devis de maintenance.",
      },
      {
        heading: "Options de devis",
        text: "Le devis peut prévoir une demande de commande, une demande de devis avant la vente, ou un paiement en ligne seulement s’il est écrit dans le devis. Le choix dépend de vos produits et de la façon dont vous voulez être contacté.",
      },
      {
        heading: "Exemple de parcours",
        text: "La démonstration Catalogue Habitat montre un visiteur qui filtre des fiches, compare deux choix, puis appelle. Ce n’est pas une boutique cliente livrée, et aucun paiement en ligne n’y est présenté comme inclus.",
      },
      {
        heading: "Preuves déjà publiées",
        text: "Aucun site de boutique cliente n’est publié ici. Le site client dont la livraison est présentée est celui d’une entreprise de nettoyage, sans adresse. Le site EVLE-Création est le projet interne. Aucun autre lien client n’est ajouté.",
      },
    ],
    closingSections: [
      {
        heading: "Le client peut-il payer sur le site ?",
        text: "Seulement si le paiement en ligne figure au devis. Sinon, la boutique sert à demander une commande ou un devis, puis à appeler.",
      },
      {
        heading: "Combien de fiches sont incluses ?",
        text: "Le nombre est fixé dans le devis. Les fiches en plus sont un supplément.",
      },
      {
        heading: "Qui met à jour les produits ensuite ?",
        text: "La mise en ligne initiale suit les fiches fournies. Les ajouts ou corrections après la mise en ligne se précisent dans un devis, ou dans la maintenance si vous la demandez.",
      },
      {
        heading: "Parlons de votre projet",
        text: "Pour une boutique, indiquez vos produits ou prestations, le nombre de fiches, et si vous voulez un paiement en ligne. Appelez le 07 46 19 64 09, ou écrivez dans le formulaire de devis ci-dessous.",
      },
    ],
  },
  {
    path: "/site-internet-artisan",
    title: "site internet artisan | EVLE-Création",
    description:
      "site internet artisan : présenter le métier, la zone et le téléphone, pour être appelé depuis le mobile. Site vitrine à partir de 500 €.",
    heading: "site internet artisan",
    intro:
      "Un site internet artisan sert à être trouvé, puis appelé. Le visiteur voit le métier, la ville, les prestations et la zone, puis appelle ou demande un devis. Le site vitrine est à partir de 500 €.",
    image: "/image/carte-artisan-reel.webp",
    imageAlt: "Plombier en intervention sous un évier",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages du métier, le téléphone cliquable et le formulaire de devis.",
    extra: "Supplément possible : pages en plus, photos professionnelles, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Prestations lisibles sur téléphone",
      "Téléphone cliquable en haut de page",
      "Formulaire de demande de devis",
      "Site vitrine à partir de 500 €",
    ],
    sections: [
      {
        heading: "Ce que le visiteur doit pouvoir faire",
        text: "Il comprend le métier, voit la zone, puis appelle. Le numéro reste visible sur ordinateur et sur mobile.",
      },
    ],
  },
  {
    path: "/refonte-de-site-internet",
    title: "refonte de site internet | EVLE-Création",
    description:
      "refonte de site internet : reprendre un site existant pour remettre l’activité, le téléphone et le formulaire en évidence. Le périmètre est précisé dans le devis.",
    heading: "refonte de site internet",
    intro:
      "La refonte de site internet sert quand le site actuel ne présente plus clairement l’activité, ou quand le téléphone et le formulaire sont difficiles à trouver. La reprise à 250 € corrige ce qui bloque. Une refonte plus large est chiffrée dans le devis, après lecture du site et des accès.",
    image: "/image/carte-reprise-reel.jpg",
    imageAlt: "Commerçante regardant son téléphone au comptoir",
    offerTitle: "Reprise ou refonte",
    offerPrice: "Reprise 250 € · refonte sur devis",
    delay: "Délai indicatif : indiqué dans le devis, après lecture du site actuel et des accès.",
    delivered: "Remis au client : le site repris ou refondu selon le périmètre écrit dans le devis.",
    extra: "Supplément possible : nouvelles pages, boutique, ou contenus à créer. Si l’accès n’est pas possible, le devis le dit.",
    points: [
      "Lecture du site actuel",
      "Téléphone et formulaire remis en évidence",
      "Pages importantes lisibles sur mobile",
      "Reprise à 250 € si le périmètre le permet",
      "Refonte plus large chiffrée dans le devis",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation en ligne | EVLE-Création",
    description:
      "Plateforme de formation en ligne pour formateurs et organismes : programmes, dates, public et inscription. À partir de 1 290 €.",
    heading: "Plateforme de formation en ligne",
    intro:
      "EVLE-Création construit la plateforme de formation en ligne d’un formateur indépendant ou d’un organisme. Le visiteur comprend le programme, le public et les dates, puis s’inscrit ou demande un devis.",
    offerTitle: "Plateforme de formation",
    offerPrice: "À partir de 1 290 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des programmes et des dates.",
    delivered: "Remis au client : les pages de formation, le public, les dates prévues et l’inscription ou la demande de devis.",
    extra: "Supplément possible : espace apprenant, paiement en ligne ou replay, seulement s’ils figurent au devis.",
    points: [
      "Une page par formation : titre, programme, public et modalité",
      "Dates des sessions et nombre de places, selon le projet",
      "Inscription ou demande de renseignement",
      "Lecture claire sur téléphone",
      "Espace apprenant, paiement ou replay : chiffrés dans le devis",
    ],
    sections: [
      {
        heading: "Pour qui",
        text: "Formateurs indépendants, organismes de formation, coaches et enseignants qui vendent une session, un parcours ou une inscription.",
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
      "Chaque page vise une recherche réelle. Être trouvé sur Google doit mener à un appel, un devis ou une vente.",
    points: [
      "Un sujet par page, avec un titre compréhensible",
      "Site rapide et lisible sur téléphone",
      "Parcours clair jusqu’à l’appel ou au devis",
    ],
  },
  {
    path: "/webdesigner",
    title: "développement de site internet pour votre commerce | EVLE-Création Pro",
    description:
      "EVLE-Création, webdesigner à La Charité-sur-Loire : création de site internet et développement de site internet pour commerçants.",
    heading: "Webdesigner pour commerçants : un site qui donne envie de vous contacter",
    intro:
      "EVLE-Création accompagne les commerçants dans la création de site internet et le développement de site internet. Depuis La Charité-sur-Loire, nous réalisons des sites adaptés aux mobiles et à tous les écrans, conçus pour présenter votre activité et encourager les demandes de devis, les appels et les ventes.",
    image: "/image/accueil-site-web.jpg",
    imageAlt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
    sections: [
      {
        heading: "Création de site internet adaptée à votre activité",
        text: "Le site présente votre métier, vos services et la façon dont vos clients vous contactent, puis mène à l’appel ou au devis.",
      },
    ],
    points: ["Site vitrine à partir de 500 €"],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Contactez EVLE-Création pour échanger sur votre site internet.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-artisans",
    title: "Création de site internet pour artisans",
    description:
      "Site pour artisan : métier, ville, zone d’intervention, téléphone visible pendant le chantier, et demande de devis. Site vitrine à partir de 500 €.",
    heading: "Création de site internet pour artisans",
    intro:
      "Un artisan est souvent appelé depuis un téléphone, parfois pendant un chantier. Le site doit dire le métier, la ville et la zone, puis laisser le numéro sous le pouce.",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages du métier, le téléphone cliquable et le formulaire de devis.",
    extra: "Supplément possible : pages en plus, photos professionnelles, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Urgence, rénovation ou entretien, selon vos prestations",
      "Téléphone cliquable en haut de page",
      "Formulaire pour décrire le besoin avant le devis",
    ],
    sections: [
      {
        heading: "Besoins du métier",
        text: "Le visiteur veut savoir si vous faites de l’urgence, de la rénovation ou de l’entretien, dans quelle zone, et comment décrire le problème avant d’appeler. Un site d’artisan sert d’abord à préparer cet appel.",
      },
      {
        heading: "Détails du chantier",
        text: "Le formulaire sert à décrire le chantier : urgence, rénovation ou entretien, le lieu, et le travail demandé. Ces détails du chantier aident à préparer le devis. Aucune photo de chantier n’est inventée.",
      },
      {
        heading: "Appel pendant une intervention",
        text: "L’artisan peut être appelé pendant une intervention, depuis un téléphone. Le numéro reste cliquable en haut de page, pour que le visiteur puisse appeler même si le travail est déjà en cours sur un chantier.",
      },
      {
        heading: "Ce que le site doit montrer",
        text: "Le métier, la ville, les prestations, la zone d’intervention, et les photos du travail si vous les fournissez. Le téléphone reste cliquable en haut, sur ordinateur et sur mobile. Aucune photo de chantier n’est inventée.",
      },
      {
        heading: "Étapes pour un site d’artisan",
        text: "Vous listez les prestations et la zone. Vous envoyez, si vous les avez, des photos de chantiers déjà réalisés. Le site est relu sur téléphone, puis mis en ligne après votre accord. Le délai dépend du devis et de ces éléments.",
      },
      {
        heading: "Ce qui est remis",
        text: "Les pages du métier, le téléphone cliquable et le formulaire de devis. Le site vitrine artisan commence à partir de 500 €. Les pages en plus et les photos professionnelles se chiffrent à part.",
      },
      {
        heading: "Exemple de parcours",
        text: "La démonstration Artisan Rive montre un visiteur qui choisit urgence, rénovation ou entretien, voit le travail, puis appelle. Ce n’est pas un site client livré. Aucun site d’artisan client n’est publié ici avec une adresse.",
      },
      {
        heading: "Preuves déjà publiées",
        text: "Aucun site d’artisan client n’est publié ici. Le site client dont la livraison est présentée est celui d’une entreprise de nettoyage, sans adresse. Le site EVLE-Création est le projet interne. Aucun témoignage ni résultat d’appels n’est ajouté.",
      },
    ],
    closingSections: [
      {
        heading: "Faut-il des photos de chantier ?",
        text: "Elles aident, si vous les fournissez. Sinon le site présente le métier et la zone, sans photos inventées.",
      },
      {
        heading: "Le site remplace-t-il l’appel ?",
        text: "Non. Il aide le visiteur à comprendre le métier et la zone, puis à appeler ou à demander un devis.",
      },
      {
        heading: "Intervenez-vous seulement près de chez vous ?",
        text: "La zone d’intervention est écrite sur le site, selon ce que vous indiquez. Le visiteur doit la voir avant d’appeler.",
      },
      {
        heading: "Parlons de votre projet",
        text: "Pour un site d’artisan, indiquez le métier, la ville et la zone. Appelez EVLE-Création au 07 46 19 64 09, ou décrivez l’activité dans le formulaire de devis ci-dessous.",
      },
    ],
  },
  {
    path: "/site-internet-commercant",
    title: "Création de site internet pour commerçants | EVLE-Création",
    description:
      "Création de site internet pour commerçants : présenter le commerce, les horaires et le moyen d’appeler ou de demander un devis. Site vitrine à partir de 500 €.",
    heading: "Création de site internet pour commerçants",
    intro:
      "Un commerçant a besoin que le visiteur voie ce que le commerce propose, où il se trouve, et comment appeler ou demander un renseignement. EVLE-Création conçoit ce site pour le téléphone et les autres écrans.",
    offerTitle: "Site vitrine commerçant",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages du commerce, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : catalogue, pages en plus, photos professionnelles, ou contenus non fournis.",
    image: "/image/carte-commercant-reel.webp",
    imageAlt: "Comptoir d’une imprimerie",
    points: [
      "Présentation du commerce, des produits ou des prestations",
      "Horaires et moyen d’appeler",
      "Demande de devis ou de renseignement",
      "Lecture claire sur téléphone",
    ],
    sections: [
      {
        heading: "Ce que cette offre n’est pas",
        text: "Cette page présente l’offre de création de site internet pour commerçants. La page de commande de plats dans la Nièvre est une démonstration distincte.",
      },
      {
        heading: "Parlons de votre projet",
        text: "Contactez EVLE-Création pour présenter votre commerce.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-commercants",
    title: "Démonstration d’une page de commande | EVLE-Création",
    description:
      "Démonstration d’une page de commande de plats dans la Nièvre. Cette page n’est pas l’offre de création de site internet pour commerçants. Commande au 07 46 19 64 09 ou par e-mail.",
    heading: "Démonstration d’une page de commande",
    intro:
      "Cette page montre un parcours de commande de plats dans la Nièvre. Elle n’est pas l’offre commerciale « création de site internet pour commerçants ». Aucun nom de restaurant, aucune adresse de rue, aucun plat nommé et aucun prix ne sont publiés ici.",
    points: [
      "Démonstration d’une page de commande, distincte de l’offre commerçants",
      "Plats indiqués par le visiteur, sans carte inventée",
      "Retrait ou livraison dans la Nièvre",
      "Commande par formulaire, téléphone 07 46 19 64 09 ou e-mail williams@evle-dev.fr",
    ],
    sections: [
      {
        heading: "Rôle de cette page",
        text: "Le visiteur peut tester le parcours de commande. Pour un site de commerce, l’offre est la création de site internet pour commerçants.",
      },
      {
        heading: "Comment commander dans cette démonstration",
        text: "Indiquez les plats et les quantités, choisissez la date, puis le retrait ou la livraison dans la Nièvre. Envoyez la commande par le formulaire, ou appelez le 07 46 19 64 09.",
      },
      {
        heading: "Retrait et livraison",
        text: "La livraison se fait dans la Nièvre. Vous pouvez aussi choisir le retrait.",
      },
      {
        heading: "Proposez le prochain plat",
        text: "Vous pouvez proposer un plat par le formulaire de la page, par téléphone au 07 46 19 64 09, ou par e-mail à williams@evle-dev.fr.",
      },
      {
        heading: "Commander ou appeler",
        text: "Pour commander, appelez le 07 46 19 64 09 ou écrivez à williams@evle-dev.fr.",
      },
    ],
    closingSections: [
      {
        heading: "Passer commande",
        text: "Dans cette démonstration, commandez au 07 46 19 64 09 ou à williams@evle-dev.fr.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-formateurs",
    title: "Création de site internet pour formateurs",
    description:
      "Un site web adapté au mobile et à tous les écrans aide vos futurs participants à découvrir vos formations et à vous contacter. EVLE-Création conçoit des sites qui présentent clairement votre activité et facilitent les demandes d’inscription ou de renseignements.",
    heading: "Création de site internet pour formateurs",
    intro:
      "Un site adapté au mobile aide les futurs participants à découvrir les formations et à vous contacter. EVLE-Création présente l’offre et facilite l’inscription ou la demande de renseignement.",
    offerTitle: "Site formateur",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des programmes et des dates.",
    delivered: "Remis au client : les pages de formation, le public, les dates prévues et le contact.",
    extra: "Supplément possible : plateforme plus complète, espace apprenant ou paiement, seulement s’ils figurent au devis.",
    points: [
      "Formations, public et dates lisibles",
      "Inscription ou demande de renseignement",
      "Lecture claire sur téléphone",
    ],
    sections: [
      {
        heading: "Parlons de vos formations",
        text: "Contactez EVLE-Création pour présenter votre activité de formation.",
      },
    ],
  },
  {
    path: "/tarifs",
    title: "Tarifs | EVLE-Création",
    description:
      "Tarifs EVLE-Création : site vitrine à partir de 500 €, boutique à partir de 1 200 €, reprise 250 €, diagnostic 150 €. Appelez le 07 46 19 64 09.",
    heading: "Tarifs",
    intro:
      "Les montants sont des points de départ. Le délai, ce qui est remis et les suppléments sont précisés dans le devis.",
    points: [
      "Site vitrine : à partir de 500 €",
      "Boutique : à partir de 1 200 €",
      "Reprise : 250 €",
      "Diagnostic ciblé : 150 €",
      "Maintenance : à partir de 49 € / mois",
      "Plateforme de formation en ligne : à partir de 1 290 €",
    ],
    sections: [
      {
        heading: "Site vitrine",
        text: "À partir de 500 €. Un site clair pour présenter l’activité et faire appeler. Le délai est indiqué dans le devis, après réception des textes, des photos et des accès.",
      },
      {
        heading: "Boutique",
        text: "À partir de 1 200 €. Un catalogue lisible jusqu’à la commande ou au devis. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
      },
      {
        heading: "Reprise",
        text: "250 €. On reprend le site existant pour débloquer les contacts. Une refonte complète n’est pas incluse.",
      },
      {
        heading: "Diagnostic ciblé",
        text: "150 €. On voit ce qui empêche le site de convertir, puis on en parle. Les corrections elles-mêmes sont chiffrées ensuite.",
      },
    ],
  },
  {
    path: "/questions",
    title: "Questions fréquentes | EVLE-Création",
    description:
      "Réponses sur les services EVLE-Création, le public visé, les tarifs, les démonstrations et le contact. Appelez le 07 46 19 64 09.",
    heading: "Questions fréquentes",
    intro: "Les réponses utiles avant d’appeler ou de demander un devis.",
    points: [],
    sections: [
      {
        heading: "Que propose EVLE-Création ?",
        text: "La création de site, la boutique en ligne, la reprise d’un site déjà en ligne, la maintenance et le diagnostic. Chaque prestation a sa page, avec le détail de ce qui est fait.",
      },
      {
        heading: "À qui s’adresse ce travail ?",
        text: "Aux artisans, commerçants, formateurs et petites entreprises qui veulent un site lisible, avec le téléphone et le devis faciles à trouver.",
      },
      {
        heading: "Combien coûte un site ?",
        text: "Un site vitrine commence à partir de 500 €. Une boutique commence à partir de 1 200 €. La reprise est à 250 €, le diagnostic ciblé à 150 €. Le montant exact est indiqué dans le devis.",
      },
      {
        heading: "Quelle est la différence entre une réalisation et une démonstration ?",
        text: "Une réalisation est un site livré pour une entreprise. Le site EVLE-Création est le site interne. Un exemple montre un parcours possible. Pour un site adapté à votre activité, appelez le 07 46 19 64 09.",
      },
      {
        heading: "Comment vous contacter ?",
        text: "Par téléphone au 07 46 19 64 09, par e-mail à williams@evle-dev.fr, ou avec le formulaire de devis.",
      },
    ],
  },
];
