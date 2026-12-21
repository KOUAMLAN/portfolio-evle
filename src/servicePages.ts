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
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    path: "/creation",
    title: "Création de site internet | EVLE-Création",
    description:
      "Création de site internet pour artisans, commerçants, TPE et formateurs. Site vitrine à partir de 500 €.",
    heading: "Création de site internet",
    intro:
      "EVLE-Création crée le site des TPE, PME, artisans, commerçants et formateurs. Cette page présente la création d’un site vitrine.",
    offerTitle: "Site vitrine",
    offerPrice: "À partir de 500 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des textes, des photos et des accès.",
    delivered: "Remis au client : le site en ligne, les pages convenues, le téléphone cliquable et le formulaire.",
    extra: "Supplément possible : pages en plus, textes à rédiger, ou contenus non fournis.",
    points: [
      "Activité, services, zone et formulaire",
      "Affichage soigné sur téléphone",
      "Pages prévues pour être trouvées sur Google",
      "Mise en ligne après validation",
    ],
  },
  {
    path: "/reprise",
    title: "Reprise de site WordPress, Wix ou Shopify | EVLE-Création",
    description:
      "Reprise de site à 250 € pour une TPE : appels, mobile, formulaire, HTTPS, accès, pages altérées. WordPress, Wix ou Shopify, selon les accès.",
    heading: "Reprise de sites existants",
    intro:
      "Un site déjà en ligne peut rester ouvert tout en cessant d’apporter des appels. Le visiteur ne trouve pas le numéro, le mobile casse la lecture, le formulaire ne part pas, le navigateur signale une page non sécurisée, ou l’accès d’administration a été perdu. EVLE-Création reprend le site existant pour traiter ces blocages, sur WordPress, Wix, Shopify ou un site créé avec un outil d’IA, sous réserve de compatibilité et d’accès. La reprise est à 250 €. Un diagnostic ciblé à 150 € permet d’abord de lister ce qui bloque.",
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
        heading: "Le site est en ligne, mais il n’apporte plus d’appels",
        text: "Le problème le plus tenace n’est pas toujours une page « moche ». Souvent, le visiteur arrive, ne comprend pas l’activité en quelques secondes, ne voit pas le téléphone, et repart. Un menu trop long, un numéro relégué en bas de page, un bouton Contact sans numéro cliquable, ou des horaires absents suffisent à perdre l’appel. EVLE-Création relit le parcours réel : ce que voit une personne pressée sur téléphone, puis ce qui l’empêche d’appeler ou de demander un devis. La reprise remet l’activité, la zone et le moyen de contact là où ils se voient.",
      },
      {
        heading: "Téléphone difficile à trouver",
        text: "Si le numéro n’est pas visible en haut de page, beaucoup de visiteurs n’iront pas le chercher. Sur mobile, un numéro non cliquable oblige à le recopier. La reprise peut rendre le téléphone visible et cliquable, et vérifier que le lien d’appel correspond bien au numéro affiché. Cela dépend de l’accès au thème, à l’éditeur ou au code du site.",
      },
      {
        heading: "Affichage cassé sur mobile",
        text: "Un site lisible sur ordinateur peut devenir inutilisable sur smartphone : texte trop petit, boutons hors écran, menu qui recouvre le contenu, images trop lourdes, formulaire impossible à remplir. La reprise contrôle les pages importantes sur téléphone, tablette et ordinateur, puis corrige ce qui bloque la lecture et le contact, dans la limite de ce que la plateforme permet de modifier.",
      },
      {
        heading: "Formulaire qui ne part pas",
        text: "Un formulaire peut sembler fonctionner alors que le message n’arrive jamais : champ obligatoire mal réglé, envoi vers une ancienne adresse, message d’erreur absent, ou service d’envoi désactivé. EVLE-Création peut tester le parcours visible, vérifier la destination indiquée et corriger le formulaire lorsque l’accès le permet. La réception dans une boîte mail précise ne peut être confirmée qu’avec l’accès à cette boîte ou un retour du destinataire.",
      },
      {
        heading: "HTTPS, contenu mixte et avertissement du navigateur",
        text: "Un cadenas absent, une page encore en HTTP, ou des images et scripts chargés en HTTP sur une page HTTPS déclenchent un avertissement ou un affichage incomplet. Le visiteur hésite alors à appeler ou à écrire. La reprise peut contrôler l’adresse publique, le certificat visible et le contenu mixte. L’activation réelle du HTTPS dépend de l’hébergeur, du nom de domaine et des droits sur la plateforme. Aucune intervention ne constitue une garantie de sécurité absolue.",
      },
      {
        heading: "WordPress, Wix ou Shopify laissés sans suivi",
        text: "Un thème ancien, des extensions inutilisées, une boutique dont les fiches ne s’ouvrent plus, ou un éditeur Wix dont une page a été déplacée créent des pannes discrètes. EVLE-Création peut relire l’état visible du site, repérer les pages cassées et proposer les corrections possibles. Les mises à jour, la boutique et les réglages internes ne se font que si un accès administrateur est fourni. Le paiement en ligne, le stock et la base de données restent du ressort de la plateforme et du client, sauf mention contraire dans le devis.",
      },
      {
        heading: "Accès perdus",
        text: "Il arrive que le prestataire précédent ne réponde plus, que l’e-mail d’administration soit inaccessible, ou que personne ne sache où le nom de domaine est géré. Sans accès, certaines corrections sont impossibles. La reprise commence donc par inventorier ce qui est disponible : hébergeur, CMS, registrar, boîte mail liée au site. EVLE-Création indique clairement ce qui peut être fait avec les accès fournis, et ce qui doit d’abord être récupéré par le titulaire du compte.",
      },
      {
        heading: "Pages piratées, défigurées ou saturées de spam",
        text: "Une page d’accueil remplacée, des liens inconnus, des commentaires automatiques, des redirections vers un autre site, ou des messages indésirables dans le formulaire sont des signaux sérieux. La reprise peut constater ce qui est visible publiquement, retirer le contenu injecté lorsque l’accès le permet, et rétablir les pages convenues. Un nettoyage utile demande souvent l’accès à l’administration, à l’hébergement et aux comptes liés. Aucune promesse n’est faite d’immunité définitive, ni de maîtrise complète des sauvegardes, des paiements ou des bases de données.",
      },
      {
        heading: "Pages lentes",
        text: "Des images trop lourdes, trop de scripts, ou une page d’accueil surchargée font attendre le visiteur, surtout en 4G. La reprise peut alléger les pages importantes et vérifier que le téléphone et le formulaire restent utilisables pendant le chargement. Le gain dépend de l’hébergement et de ce que la plateforme autorise.",
      },
      {
        heading: "Ce qui peut être vérifié, et ce qui dépend des accès",
        text: "Sans identifiant, EVLE-Création peut déjà lire le site public : mobile, téléphone, formulaire visible, HTTPS, pages d’erreur, lenteur apparente, contenu suspect. Avec les accès, il devient possible de corriger le thème, les pages, le formulaire, certains réglages HTTPS et le contenu altéré. Restent hors de cette offre, sauf devis distinct : la refonte complète, la récupération d’un compte dont le titulaire n’a plus la preuve d’identité, le paiement en ligne, l’administration avancée d’une base de données, et toute garantie de position dans Google.",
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
      "création de site e-commerce pour une TPE : boutique à partir de 1 200 €, fiches produits, téléphone et demande de commande. Le paiement en ligne n’est pas inclus sauf s’il figure au devis.",
    heading: "création de site e-commerce",
    intro:
      "La création de site e-commerce met les produits ou les prestations devant le client, sur téléphone, jusqu’à la commande ou au devis. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
    image: "/image/accueil-ecommerce.jpg",
    imageAlt: "Commerçante préparant un colis de produits",
    offerTitle: "Boutique",
    offerPrice: "À partir de 1 200 €",
    delay: "Délai indicatif : indiqué dans le devis, après réception des fiches, des photos et des accès.",
    delivered: "Remis au client : le catalogue en ligne, les fiches convenues, le téléphone et la demande de commande ou de devis.",
    extra: "Supplément possible : fiches en plus, photos produits, stock avancé. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
    points: [
      "Catalogue et fiches claires",
      "Parcours mobile",
      "Commande ou demande de devis",
      "Paiement en ligne non inclus, sauf s’il figure au devis",
      "Pages produits lisibles pour Google",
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
    image: "/image/carte-artisan-reel.jpg",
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
        text: "Le site présente votre métier, vos services et la façon dont vos clients vous contactent. Chaque page suit votre activité, pour que le visiteur comprenne l’offre puis appelle ou demande un devis.",
      },
      {
        heading: "Un site pensé pour votre commerce",
        text: "Besoin d’un site vitrine ou d’une boutique en ligne ? Votre projet est réalisé selon vos objectifs, vos services et votre clientèle. Une navigation claire et un affichage soigné aident vos visiteurs à trouver les informations essentielles et à passer à l’action.",
      },
      {
        heading: "Création ou refonte de site web",
        text: "EVLE-Création vous conseille pour créer ou faire évoluer votre présence en ligne, avec une solution adaptée à votre activité et à votre budget.",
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
      "Votre savoir-faire mérite d’être facile à trouver et à comprendre. EVLE-Création conçoit des sites adaptés au mobile et à tous les écrans, pour présenter votre activité et guider vos visiteurs vers une demande de devis ou un appel.",
    heading: "Création de site internet pour artisans",
    points: [],
    sections: [
      {
        heading: "Un site web qui aide vos clients à vous contacter",
        text: "Votre savoir-faire mérite d’être facile à trouver et à comprendre. EVLE-Création conçoit des sites adaptés au mobile et à tous les écrans, pour présenter votre activité et guider vos visiteurs vers une demande de devis ou un appel.",
      },
      {
        heading: "Un site à l’image de votre métier",
        text: "Présentez vos services, vos réalisations et votre façon de travailler avec des pages claires. Vos clients peuvent parcourir votre site sur téléphone, tablette ou ordinateur.",
      },
      {
        heading: "De la création à la maintenance",
        text: "Que vous partiez de zéro ou que votre site ait besoin d’être repris, EVLE-Création vous accompagne de la création à la maintenance pour garder un outil numérique fiable et utile à votre activité.",
      },
      {
        heading: "Parlons de votre projet",
        text: "Vous souhaitez créer ou faire évoluer votre site internet ? Contactez EVLE-Création pour présenter votre activité et vos besoins.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-commercants",
    title: "Plats faits maison | démonstration traiteur à domicile EVLE-Création",
    description:
      "Démonstration EVLE-Création : site pour des plats faits maison et un traiteur à domicile. Cartes d’exemple, galerie, commande et paiement d’exemple. Ce n’est pas un site client livré.",
    heading: "Plats faits maison",
    intro:
      "Démonstration / exemple, pas un site client livré. EVLE-Création présente ici un site pour une activité de plats faits maison, préparés à domicile, pour tous. Le nom de l’activité, l’adresse, le téléphone et les horaires restent à renseigner. Aucune adresse de domicile n’est publiée.",
    image: "/demos/ohmyfood/assets/images/restaurants/jay-wennington-N_Y88TWmGwA-unsplash.jpg",
    imageAlt: "Plat servi, illustration de la démonstration plats faits maison",
    points: [
      "Offre claire : plats faits maison, préparation à domicile, pour tous",
      "Choix des plats par clic, puis ajout ou retrait des ingrédients d’exemple",
      "Cartes d’exemple et plats du moment",
      "Bannière photo pour choisir une carte",
      "Galerie photo avec filtres et agrandissement",
      "Retrait et livraison indiqués « à préciser » tant qu’ils ne sont pas fournis",
      "Coordonnées remplaçables : nom, adresse, téléphone, horaires et GPS à renseigner",
      "Commande d’exemple et paiement d’exemple, sans débit réel",
      "Contact EVLE-Création distinct : 07 46 19 64 09 ou williams@evle-dev.fr",
    ],
    sections: [
      {
        heading: "Plats faits maison et préparation à domicile",
        text: "La page présente une activité d’auto-entrepreneur qui cuisine à domicile et prépare des plats pour tous. Les cartes Assiettes du jour, Plats à partager, Douceurs maison et Menus de fête sont des exemples. Les plats et prix réels seront mis à jour lorsque l’activité les fournira.",
      },
      {
        heading: "Comment commander",
        text: "Le visiteur clique un plat, le voit sélectionné, puis ajoute ou retire les ingrédients d’exemple. Le récapitulatif se met à jour tout de suite. Pour confirmer, il appelle EVLE-Création. Le retrait et la livraison restent à préciser. Aucune zone de livraison n’est inventée.",
      },
      {
        heading: "Galerie photo",
        text: "La galerie présente des photos de plats. Le visiteur filtre par type de carte, puis agrandit une photo.",
      },
      {
        heading: "Bannière photo",
        text: "Une bannière photo défile pour présenter les cartes. Le visiteur peut choisir une carte depuis la bannière, sur ordinateur comme sur téléphone.",
      },
      {
        heading: "Allergènes",
        text: "Les allergènes seront indiqués plat par plat lorsque la carte réelle sera fournie. Aucune liste d’allergènes n’est inventée sur cette démonstration.",
      },
      {
        heading: "Coordonnées de l’activité",
        text: "Bloc remplaçable. Nom de l’activité : à renseigner. Préparation : à domicile, plats faits maison. Adresse : à renseigner. Téléphone de l’activité : à renseigner. Horaires : à renseigner. Coordonnées GPS : à renseigner. Instagram : à renseigner. YouTube : à renseigner. Aucune adresse de domicile n’est publiée. Le contact EVLE-Création reste distinct : 07 46 19 64 09 ou williams@evle-dev.fr.",
      },
      {
        heading: "Commande d’exemple",
        text: "Le formulaire d’exemple demande la date, l’heure, le nombre de parts, le nom et le téléphone. Démonstration uniquement : ce formulaire n’enregistre aucune commande réelle. Pour confirmer, le visiteur appelle EVLE-Création au 07 46 19 64 09.",
      },
      {
        heading: "Paiement en ligne d’exemple",
        text: "La zone de paiement est un exemple visuel. Le titulaire de l’activité crée lui-même le compte de paiement. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis.",
      },
      {
        heading: "Commander ou appeler",
        text: "Pour commander ou appeler dans cette démonstration, utilisez le contact EVLE-Création : 07 46 19 64 09 ou williams@evle-dev.fr. Ce numéro et cet e-mail sont ceux d’EVLE-Création. Ils ne sont pas le numéro privé de l’activité.",
      },
      {
        heading: "Lecture sur mobile",
        text: "Le visiteur ouvre la page sur téléphone, clique un plat, ajoute ou retire les ingrédients, parcourt la bannière, la galerie et les coordonnées à renseigner, puis appelle EVLE-Création. Le menu mobile reste accessible, et le numéro EVLE-Création reste visible pendant le défilement.",
      },
      {
        heading: "Accès et mots de passe",
        text: "Le propriétaire garde les mots de passe et les accès. EVLE-Création ne les publie pas.",
      },
      {
        heading: "Création de site internet pour des plats faits maison",
        text: "Cette page est une offre de démonstration EVLE-Création, liée à la création de site internet pour commerçants. Elle montre un site pour des plats faits maison préparés à domicile. Pour un vrai projet, EVLE-Création crée le site, les cartes, la galerie, le bloc de coordonnées et le moyen d’appeler ou de commander. Le paiement en ligne n’est pas inclus, sauf s’il figure au devis. Un site clair aide à être trouvé, sans garantir une place précise dans les résultats de recherche.",
      },
    ],
    closingSections: [
      {
        heading: "Parlons de votre projet",
        text: "Pour un site réel de plats faits maison, contactez EVLE-Création.",
      },
    ],
  },
  {
    path: "/creation-de-site-internet-pour-formateurs",
    title: "Création de site internet pour formateurs",
    description:
      "Un site web adapté au mobile et à tous les écrans aide vos futurs participants à découvrir vos formations et à vous contacter. EVLE-Création conçoit des sites qui présentent clairement votre activité et facilitent les demandes d’inscription ou de renseignements.",
    heading: "Création de site internet pour formateurs",
    points: [],
    sections: [
      {
        heading: "Présentez vos formations avec un site simple à parcourir",
        text: "Un site web adapté au mobile et à tous les écrans aide vos futurs participants à découvrir vos formations et à vous contacter. EVLE-Création conçoit des sites qui présentent clairement votre activité et facilitent les demandes d’inscription ou de renseignements.",
      },
      {
        heading: "Des informations faciles à trouver",
        text: "Organisez vos contenus pour que vos visiteurs comprennent votre offre et sachent comment vous contacter. Votre site reste lisible sur téléphone, tablette et ordinateur.",
      },
      {
        heading: "Un outil numérique suivi dans le temps",
        text: "EVLE-Création vous accompagne de la création à la maintenance afin que votre site reste fiable et utile à votre activité.",
      },
      {
        heading: "Parlons de vos formations",
        text: "Vous souhaitez créer ou reprendre le site de votre activité de formation ? Contactez EVLE-Création pour présenter vos besoins.",
      },
    ],
  },
];
