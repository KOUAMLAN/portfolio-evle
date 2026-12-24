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
      "Création d’un site vitrine pour une TPE ou une PME : pages de l’activité, téléphone et formulaire. À partir de 500 € TTC. Le délai dépend du devis et des contenus fournis.",
    heading: "Création de site internet",
    intro:
      "Site vitrine pour une petite entreprise : présenter l’activité, puis appeler ou demander un devis.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : indiqué dans le devis, après les textes, les photos et les accès.",
    delivered: "Remis : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément : pages en plus, textes à rédiger, photos, boutique, ou contenus non fournis.",
    stepsHeading: "Étapes",
    steps: [
      "Devis, puis réception des textes, photos et accès",
      "Pages convenues, avec téléphone et formulaire",
      "Mise en ligne après votre validation",
    ],
    points: [],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Décrivez l’activité dans le formulaire de devis ci-dessous.",
      },
    ],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise de site à 250 € TTC pour une TPE : appels, mobile, formulaire, HTTPS, accès, pages altérées. WordPress, Wix ou Shopify, selon les accès.",
    heading: "Reprise de sites existants",
    intro:
      "La reprise corrige un site déjà en ligne qui n’apporte plus d’appels, sous réserve d’accès. Prix : 250 € TTC.",
    offerTitle: "Reprise",
    offerPrice: "250 € TTC",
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
        text: "Pour faire relire un site qui n’apporte plus d’appels, appelez EVLE-Création, ou décrivez le site dans le formulaire de devis ci-dessous. Indiquez l’adresse du site et, si vous les avez, les accès disponibles.",
      },
    ],
  },
  {
    path: "/maintenance",
    title: "Maintenance site internet entreprise | EVLE-Création",
    description:
      "Maintenance site internet entreprise : corrections, mises à jour et suivi pour TPE et PME. À partir de 49 € TTC par mois.",
    heading: "Maintenance site internet entreprise",
    intro:
      "La maintenance site internet entreprise garde le site utile après la mise en ligne : pages, formulaire, mises à jour et petites modifications.",
    offerTitle: "Maintenance",
    offerPrice: "À partir de 49 € TTC / mois",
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
    title: "Diagnostic ciblé 150 € TTC | EVLE-Création",
    description:
      "Diagnostic ciblé à 150 € TTC : voir pourquoi le site n’attire pas d’appels, avec la liste de ce qui est inclus et exclu.",
    heading: "Diagnostic ciblé",
    intro:
      "Le diagnostic ciblé sert à voir ce qui bloque les appels et les devis. Inclus : lecture du parcours, contrôle des accès, des formulaires et du HTTPS, puis liste des corrections. Non inclus : les corrections elles-mêmes, la refonte et toute promesse de sécurité absolue.",
    offerTitle: "Diagnostic ciblé",
    offerPrice: "150 € TTC",
    delay: "Délai indicatif : indiqué après réception de l’adresse du site et des accès utiles.",
    delivered: "Remis au client : la liste des corrections, puis un échange pour présenter les conclusions.",
    extra: "Supplément possible : les corrections elles-mêmes, chiffrées ensuite dans un devis séparé.",
    points: [
      "Échange pour présenter les conclusions",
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
      "Boutique en ligne pour une TPE à partir de 1 200 € TTC : catalogue, fiches, et parcours de commande ou de devis.",
    heading: "création de site e-commerce",
    intro:
      "Catalogue de fiches, puis demande de commande ou de devis. Distinct d’un site vitrine.",
    image: "/image/accueil-ecommerce.webp",
    imageAlt: "Commerçante préparant un colis de produits",
    offerTitle: "Boutique",
    offerPrice: "À partir de 1 200 € TTC",
    delay: "Délai : indiqué dans le devis, après les fiches, les photos et les accès.",
    delivered: "Remis : le catalogue en ligne, les fiches convenues, et la demande de commande ou de devis.",
    extra: "Supplément : fiches en plus, photos produits ou stock. Paiement en ligne seulement s’il figure au devis.",
    points: [],
    sections: [
      {
        heading: "Parcours de commande",
        text: "Le visiteur ouvre une fiche, puis envoie une demande ou appelle. Le nombre de fiches est fixé dans le devis.",
      },
    ],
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
    intro:
      "Un site internet artisan sert à être trouvé, puis appelé. Le visiteur voit le métier, la ville, les prestations et la zone, puis appelle ou demande un devis. Le site vitrine est à partir de 500 € TTC.",
    image: "/image/carte-artisan-reel.webp",
    imageAlt: "Plombier en intervention sous un évier",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages du métier, le téléphone cliquable et le formulaire de devis.",
    extra: "Supplément possible : pages en plus, photos professionnelles, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Prestations lisibles sur téléphone",
      "Téléphone cliquable en haut de page",
      "Formulaire de demande de devis",
      "Site vitrine à partir de 500 € TTC",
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
      "La refonte de site internet sert quand le site actuel ne présente plus clairement l’activité, ou quand le téléphone et le formulaire sont difficiles à trouver. La reprise à 250 € TTC corrige ce qui bloque. Une refonte plus large est chiffrée dans le devis, après lecture du site et des accès.",
    image: "/image/carte-reprise-reel.webp",
    imageAlt: "Commerçante regardant son téléphone au comptoir",
    offerTitle: "Reprise ou refonte",
    offerPrice: "Reprise 250 € TTC · refonte sur devis",
    delay: "Délai indicatif : indiqué dans le devis, après lecture du site actuel et des accès.",
    delivered: "Remis au client : le site repris ou refondu selon le périmètre écrit dans le devis.",
    extra: "Supplément possible : nouvelles pages, boutique, ou contenus à créer. Si l’accès n’est pas possible, le devis le dit.",
    points: [
      "Lecture du site actuel",
      "Téléphone et formulaire remis en évidence",
      "Pages importantes lisibles sur mobile",
      "Reprise à 250 € TTC si le périmètre le permet",
      "Refonte plus large chiffrée dans le devis",
    ],
  },
  {
    path: "/formation",
    title: "Plateforme de formation en ligne | EVLE-Création",
    description:
      "Plateforme de formation en ligne pour formateurs et organismes : programmes, dates, public et inscription. À partir de 1 290 € TTC. Distincte du site formateur à partir de 500 € TTC.",
    heading: "Plateforme de formation en ligne",
    intro:
      "EVLE-Création construit la plateforme de formation en ligne d’un formateur indépendant ou d’un organisme. Le visiteur comprend le programme, le public et les dates, puis s’inscrit ou demande un devis. Cette plateforme, à partir de 1 290 € TTC, est distincte du site formateur de présentation, à partir de 500 € TTC.",
    offerTitle: "Plateforme de formation",
    offerPrice: "À partir de 1 290 € TTC",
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
      "Référencement pour TPE : pages claires, titres compréhensibles et parcours jusqu’à l’appel ou au devis. Tarif et délai indiqués dans le devis. Pas de publicité payante ni de position Google garantie.",
    heading: "Référencement",
    intro:
      "Chaque page vise une recherche réelle. Être trouvé doit mener à un appel, un devis ou une vente. Le tarif et le délai sont indiqués dans le devis, après lecture du site et des pages concernées.",
    offerTitle: "Référencement",
    offerPrice: "Sur devis",
    delay: "Délai : indiqué dans le devis, après lecture du site et des pages à travailler.",
    delivered:
      "Remis : les pages convenues, avec un sujet clair, un titre compréhensible et un parcours jusqu’à l’appel ou au devis.",
    extra:
      "Supplément : pages en plus, textes à rédiger, ou suivi après la mise en ligne, seulement s’ils figurent au devis.",
    points: [
      "Diagnostic des pages qui doivent générer des contacts",
      "Un sujet par page, avec un titre compréhensible",
      "Site rapide et lisible sur téléphone",
      "Référencement local : activité, ville et zone, quand le projet le demande",
      "Parcours clair jusqu’à l’appel ou au devis",
    ],
    sections: [
      {
        heading: "Prestations incluses",
        text: "Lecture des pages qui doivent générer des contacts, un sujet par page, titres compréhensibles, affichage lisible sur téléphone, et parcours jusqu’à l’appel ou au formulaire de devis. Le référencement local est inclus quand l’activité dépend d’une ville ou d’une zone.",
      },
      {
        heading: "Livrables",
        text: "Les pages convenues dans le devis, avec le titre, le contenu utile et le moyen d’appeler ou de demander un devis.",
      },
      {
        heading: "Ce qui n’est pas inclus",
        text: "La publicité payante, une position garantie sur Google, la boutique en ligne, la maintenance mensuelle et la rédaction de contenus non fournis, sauf mention dans le devis. Le diagnostic ciblé à 150 € TTC reste une prestation distincte.",
      },
      {
        heading: "Tarif et délai",
        text: "Aucun tarif fixe n’est publié pour cette offre. Le montant et le délai sont écrits dans le devis, selon le nombre de pages et l’état du site.",
      },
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
    image: "/image/accueil-site-web.webp",
    imageAlt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
    sections: [
      {
        heading: "Création de site internet adaptée à votre activité",
        text: "Le site présente votre métier, vos services et la façon dont vos clients vous contactent, puis mène à l’appel ou au devis.",
      },
    ],
    points: ["Site vitrine à partir de 500 € TTC"],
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
      "Site pour artisan : métier, ville, zone d’intervention, téléphone visible pendant le chantier, et demande de devis. Site vitrine à partir de 500 € TTC.",
    heading: "Création de site internet pour artisans",
    intro:
      "Le visiteur lit le métier et la zone, puis appelle, y compris pendant un chantier.",
    offerTitle: "Site vitrine artisan",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai : indiqué dans le devis, après les textes, les photos et les accès.",
    delivered: "Remis : les pages du métier et de la zone, le téléphone cliquable et le formulaire.",
    extra: "Supplément : pages en plus, photos de chantier, ou contenus non fournis.",
    points: [
      "Métier, ville et zone d’intervention",
      "Téléphone visible pendant une intervention",
      "Formulaire pour décrire le besoin",
    ],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Indiquez le métier, la ville et la zone dans le formulaire ci-dessous.",
      },
    ],
  },
  {
    path: "/site-internet-commercant",
    title: "Création de site internet pour commerçants | EVLE-Création",
    description:
      "Création de site internet pour commerçants : site vitrine, boutique en ligne ou refonte, adapté au mobile et à tous les écrans. Site vitrine à partir de 500 € TTC.",
    heading: "Création de site internet pour commerçants",
    intro:
      "EVLE-Création accompagne les commerçants dans la création ou l’amélioration de leur présence en ligne. Nous concevons des sites adaptés au mobile et à tous les écrans, afin de favoriser les appels, les demandes de devis et les ventes.",
    offerTitle: "Site vitrine commerçant",
    offerPrice: "À partir de 500 € TTC",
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
        heading: "Un site professionnel adapté à votre activité",
        text: "Pour présenter vos produits et vos services, nous réalisons un site vitrine clair et efficace. Si vous disposez d’un catalogue à vendre en ligne, la création d’un site e-commerce peut vous aider à développer votre boutique, y compris pour une petite entreprise.\n\nVotre site a besoin d’évoluer ? La refonte améliore son apparence, le confort de navigation et l’adaptation aux téléphones. Le webdesign et la conception du site tiennent compte de vos objectifs à chaque étape du développement.",
      },
      {
        heading: "Un site pensé pour attirer des clients",
        text: "Un site qui n’attire pas de clients manque souvent de clarté, de visibilité ou d’appels à l’action. Un site lent sur téléphone, tablette ou ordinateur risque également de faire partir les visiteurs. Nous vous aidons à améliorer l’expérience de vos clients, que vous soyez commerçant ou que vous recherchiez un site internet pour artisan.",
      },
      {
        heading: "Parlons de votre projet",
        text: "EVLE-Création accompagne les entreprises partout en France. Décrivez votre projet dans le formulaire ci-dessous afin d’en échanger.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-commercants",
    title: "Démonstration d’une page de commande | EVLE-Création",
    description:
      "Démonstration d’une page de commande de plats dans la Nièvre. Cette page n’est pas l’offre de création de site internet pour commerçants. Commande par téléphone ou par e-mail.",
    heading: "Démonstration d’une page de commande",
    intro:
      "Cette page montre un parcours de commande de plats dans la Nièvre. Elle n’est pas l’offre commerciale « création de site internet pour commerçants ». Aucun nom de restaurant, aucune adresse de rue, aucun plat nommé et aucun prix ne sont publiés ici.",
    points: [
      "Démonstration d’une page de commande, distincte de l’offre commerçants",
      "Plats indiqués par le visiteur, sans carte inventée",
      "Retrait ou livraison dans la Nièvre",
      "Commande par formulaire, téléphone ou e-mail williams@evle-dev.fr",
    ],
    sections: [
      {
        heading: "Rôle de cette page",
        text: "Le visiteur peut tester le parcours de commande. Pour un site de commerce, l’offre est la création de site internet pour commerçants.",
      },
      {
        heading: "Comment commander dans cette démonstration",
        text: "Indiquez les plats et les quantités, choisissez la date, puis le retrait ou la livraison dans la Nièvre. Envoyez la commande par le formulaire, ou appelez.",
      },
      {
        heading: "Retrait et livraison",
        text: "La livraison se fait dans la Nièvre. Vous pouvez aussi choisir le retrait.",
      },
      {
        heading: "Proposez le prochain plat",
        text: "Vous pouvez proposer un plat par le formulaire de la page, par téléphone, ou par e-mail à williams@evle-dev.fr.",
      },
      {
        heading: "Commander ou appeler",
        text: "Pour commander, appelez ou écrivez à williams@evle-dev.fr.",
      },
    ],
    closingSections: [
      {
        heading: "Passer commande",
        text: "Dans cette démonstration, commandez par téléphone ou à williams@evle-dev.fr.",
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
      "Le site formateur de présentation commence à 500 € TTC. La plateforme de formation en ligne, avec programmes, dates et inscription, commence à 1 290 € TTC.",
    offerTitle: "Site formateur",
    offerPrice: "À partir de 500 € TTC",
    delay: "Délai indicatif : indiqué dans le devis, après réception des programmes et des dates.",
    delivered: "Remis au client : les pages de formation, le public, les dates prévues et le contact.",
    extra: "La plateforme de formation en ligne, à partir de 1 290 € TTC, est une autre prestation. Espace apprenant, paiement ou replay : seulement s’ils figurent au devis.",
    points: [
      "Site formateur de présentation : à partir de 500 € TTC",
      "Plateforme de formation en ligne : à partir de 1 290 € TTC",
      "Formations, public et dates lisibles",
      "Inscription ou demande de renseignement",
      "Lecture claire sur téléphone",
    ],
    sections: [
      {
        heading: "Site formateur ou plateforme de formation",
        text: "Le site formateur présente l’activité et le contact. La plateforme ajoute programmes, dates et inscription. Espace apprenant, paiement et replay seulement s’ils figurent au devis.",
      },
    ],
  },
  {
    path: "/tarifs",
    title: "Tarifs | EVLE-Création",
    description:
      "Tarifs EVLE-Création TTC : site vitrine à partir de 500 € TTC, boutique à partir de 1 200 € TTC, reprise 250 € TTC, diagnostic 150 € TTC. Appelez le 07 46 19 64 09.",
    heading: "Tarifs",
    intro:
      "Tous les prix sont indiqués TTC. Les montants sont des points de départ. Le site formateur de présentation suit le tarif vitrine, à partir de 500 € TTC. La plateforme de formation en ligne est une autre prestation, à partir de 1 290 € TTC. Le délai, ce qui est remis et les suppléments sont précisés dans le devis.",
    points: [
      "Site vitrine, y compris site formateur : à partir de 500 € TTC",
      "Boutique : à partir de 1 200 € TTC",
      "Reprise : 250 € TTC",
      "Diagnostic ciblé : 150 € TTC",
      "Maintenance : à partir de 49 € TTC / mois",
      "Plateforme de formation en ligne : à partir de 1 290 € TTC",
    ],
    sections: [
      {
        heading: "Site vitrine",
        text: "À partir de 500 € TTC. Un site clair pour présenter l’activité et faire appeler. Le site formateur de présentation suit ce même prix de départ. Le délai est indiqué dans le devis, après réception des textes, des photos et des accès.",
      },
      {
        heading: "Boutique",
        text: "À partir de 1 200 € TTC. Un catalogue lisible jusqu’à la commande ou au devis. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
      },
      {
        heading: "Reprise",
        text: "250 € TTC. On reprend le site existant pour débloquer les contacts. Une refonte complète n’est pas incluse.",
      },
      {
        heading: "Diagnostic ciblé",
        text: "150 € TTC. On voit ce qui empêche le site de convertir, puis on présente les conclusions. Les corrections elles-mêmes sont chiffrées ensuite.",
      },
    ],
  },
  {
    path: "/questions",
    title: "Questions fréquentes | EVLE-Création",
    description:
      "Réponses sur les services EVLE-Création, le public visé, les tarifs, les exemples de sites et le contact. Appelez le 07 46 19 64 09.",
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
        text: "Tous les prix sont TTC. Un site vitrine, y compris un site formateur, commence à partir de 500 € TTC. Une boutique commence à partir de 1 200 € TTC. La plateforme de formation en ligne commence à partir de 1 290 € TTC. La reprise est à 250 € TTC, le diagnostic ciblé à 150 € TTC. Le montant exact est indiqué dans le devis.",
      },
      {
        heading: "Quelle est la différence entre un site livré et un exemple ?",
        text: "Un site livré est une réalisation pour une entreprise. Le site EVLE-Création est le site interne. Un exemple montre un parcours possible. Pour un site adapté à votre activité, appelez le 07 46 19 64 09.",
      },
      {
        heading: "Comment vous contacter ?",
        text: "Par téléphone au 07 46 19 64 09, par e-mail à williams@evle-dev.fr, ou avec le formulaire de devis.",
      },
    ],
  },
];
