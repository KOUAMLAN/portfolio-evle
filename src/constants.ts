import BookOpen from "lucide-react/dist/esm/icons/book-open";
import Users from "lucide-react/dist/esm/icons/users";
import Code from "lucide-react/dist/esm/icons/code";
import { PERSONAL_INFO } from "./personal";

export { PERSONAL_INFO };

import {
  Project,
  Social
} from "./types";


interface Backlink {
  name: string;
  url: string;
  icon: any;
  label: string;
}







export const BACKLINKS: Backlink[] = [

{
  name:"OpenClassrooms",
  url:"https://openclassrooms.com/fr/account",
  icon:BookOpen,
  label:"Mon profil formation"
},


{
  name:"React Lyon",
  url:"https://www.meetup.com/fr-FR/react-lyon/",
  icon:Users,
  label:"Communauté développeurs Lyon"
},


{
  name:"Portail Freelance",
  url:"https://www.portail-autoentrepreneur.fr/",
  icon:Code,
  label:"Ressources freelance"
}

];






export const ABOUT_DATA = {


act1_identity:

"EVLE-Création accompagne les artisans, commerçants, indépendants, TPE, PME et formateurs dans la création et l'amélioration de leurs sites Internet.",



act2_journey:

"Chaque site est construit autour d'un objectif commercial précis : appels, demandes de devis, réservations, inscriptions ou ventes. Un meilleur référencement ne suffit pas s'il ne produit pas de contacts.",



act3_stack:

"Vous n'avez pas encore de site ? L'activité et les besoins sont étudiés pour concevoir un site professionnel, lisible sur ordinateur, tablette et smartphone, avec les boutons et formulaires qui facilitent le contact.",



act4_impact:

"Vous possédez déjà un site ? Il est examiné pour repérer les problèmes techniques et les possibilités d'amélioration, puis des corrections adaptées à la plateforme existante sont proposées.",



act5_approach:

"L'objectif est un site professionnel, fonctionnel et visible, conçu pour faciliter les contacts avec vos futurs clients.",



act6_ambition:

"Contactez EVLE-Création pour étudier votre projet et demander un devis."


};



export const SERVICES = [

"Création et intégration de sites Internet",

"Amélioration de sites existants",

"Développement HTML, CSS, JavaScript et interfaces React selon les besoins",

"Correction des erreurs et tests sur ordinateur, tablette et smartphone",

"Optimisation du référencement naturel",

"Amélioration de la visibilité locale et en ligne",

"Outils d'analyse et de référencement",

"Maintenance et assistance technique"

];



export const OFFERS = [

{
  id: "creation",
  title: "Création de site",
  items: [
    "Site vitrine pour artisans, entreprises et commerçants",
    "Site professionnel avec formulaire de contact",
    "Site catalogue ou boutique en ligne",
    "Plateforme de présentation de formations",
    "Interfaces et espaces clients selon le projet"
  ]
},

{
  id: "reprise",
  title: "Reprise et amélioration",
  items: [
    "Reprise de sites WordPress, Wix, Shopify ou développés sur mesure",
    "Correction des bugs",
    "Amélioration du design et du mobile",
    "Ajout de fonctionnalités",
    "Amélioration des performances"
  ]
},

{
  id: "seo",
  title: "Référencement et visibilité",
  items: [
    "Audit SEO",
    "Optimisation des pages",
    "Référencement local",
    "Suivi des pages qui doivent générer des contacts",
    "Pages pensées pour les appels et les demandes de devis"
  ]
},

{
  id: "maintenance",
  title: "Maintenance et suivi",
  items: [
    "Sauvegardes",
    "Mises à jour",
    "Surveillance du fonctionnement",
    "Corrections et assistance",
    "Suivi SEO et bilan des demandes générées"
  ]
}

];



export const QUOTE_EXAMPLES = [
  {
    title: "Site vitrine",
    from: "790 €",
    detail: "Pages de l’activité, téléphone, formulaire de devis et affichage mobile.",
  },
  {
    title: "Boutique TPE",
    from: "1 490 €",
    detail: "Catalogue, fiches, commande ou demande de devis.",
  },
  {
    title: "Reprise d’un site",
    from: "390 €",
    detail: "Lecture d’un site WordPress, Wix, Shopify ou créé avec un outil d’IA, puis corrections convenues.",
  },
  {
    title: "Audit",
    from: "290 €",
    detail: "Accès, formulaires, HTTPS et liste des corrections.",
  },
  {
    title: "Maintenance",
    from: "49 € / mois",
    detail: "Contrôle des pages, corrections signalées et petites mises à jour.",
  },
  {
    title: "Plateforme de formation en ligne",
    from: "1 290 €",
    detail: "Programmes, dates, public et inscription.",
  },
];

export const REVIEW_URL =
  "https://goshort.io/_32a7b1b7934d3b43c831eadc54a3925c";

export const METHOD = [

"Prise de contact : comprendre l'entreprise et son objectif (appels, devis, ventes ou inscriptions).",

"Diagnostic : site existant ou non, et besoins réels.",

"Cahier des charges et devis : pages, fonctionnalités, délais et prix.",

"Création ou reprise en HTML, CSS, JavaScript et React selon le projet.",

"Tests et corrections : débogage, mobile, parcours et contrôles de sécurité adaptés.",

"Référencement : bonnes pratiques SEO sur les pages qui doivent générer des contacts.",

"Publication ou remise en service : validation client, accès et documents convenus.",

"Maintenance et suivi : appels, formulaires, devis et ventes, puis améliorations."

];






export const SKILLS_LIST = [

"HTML5 sémantique",

"CSS3 / Sass",

"JavaScript",

"React",

"Sites vitrines et formulaires de contact",

"Affichage mobile, tablette et ordinateur",

"Référencement naturel (SEO)",

"Référencement local",

"Accessibilité",

"Performance et images",

"Git & GitHub",

"Tests d'affichage et corrections"

];







export const PROJECTS: Project[] = [


{
id:1,


title:
"Kasa - Location Immobilière",


description:
"Application de location d'appartements entre particuliers développée avec React.",



tags:[
"React",
"React Router",
"Sass"
],



context:
"Projet académique de fin de parcours Front-End.",



objectives:
"Créer une SPA fluide, gérer les routes dynamiques et les erreurs 404.",



results:
"Application responsive avec architecture React modulaire.",



improvements:
"Ajout de tests unitaires et amélioration accessibilité clavier.",



gains:{

speed:
"SPA React avec routage optimisé",

ergonomics:
"Navigation intuitive et fiches logement détaillées",

mobile:
"Interface responsive mobile tablette desktop",

seo:
"Structure HTML5 optimisée"

},



repoLink:
"https://github.com/KOUAMLAN/kasa",



demoLink:
"https://kouamlan.github.io/kasa/",



embedDemo:false,



image:
"/image/projet-kasa.png"


},



{
id:2,


title:
"Argent Bank - Dashboard",


description:
"Application bancaire React avec Redux et authentification JWT.",



tags:[
"React",
"Redux",
"API REST",
"Swagger"
],



context:
"Développement front-end d'une application bancaire sécurisée.",



objectives:
"Connexion API JWT et gestion Redux.",



results:
"Dashboard utilisateur fonctionnel.",



improvements:
"Ajout graphiques dépenses et mode sombre.",



gains:{

speed:
"Redux Toolkit pour les performances",

visibility:
"Interface bancaire professionnelle",

ergonomics:
"Parcours utilisateur fluide",

mobile:
"Adaptation smartphone"

},



repoLink:
"https://github.com/KOUAMLAN/Argent_Bank",



demoLink:
"https://kouamlan.github.io/Argent_Bank/",



embedDemo:false,



image:
"/image/projet-argent.png"


},

{
id:3,


title:
"OhMyFood - Mobile First",



description:
"Site de commande de repas avec animations CSS avancées.",



tags:[
"HTML5",
"Sass",
"Animation CSS"
],



context:
"Intégration d'une maquette dynamique en approche Mobile First.",



objectives:
"Créer des animations fluides sans JavaScript et une interface responsive.",



results:
"Site performant avec animations CSS 60fps et architecture CSS BEM.",



improvements:
"Refactoring avec Tailwind CSS et ajout de fonctionnalités dynamiques.",



gains:{

speed:
"Zéro JavaScript, animations CSS fluides et chargement optimisé",

ergonomics:
"Parcours de commande simplifié et menus lisibles",

mobile:
"Conception mobile-first adaptée à tous les écrans",

seo:
"Structure HTML sémantique optimisée",

visibility:
"Design moderne avec animations engageantes"

},



repoLink:
"https://github.com/KOUAMLAN/Omyfood",



demoLink:
"/demos/ohmyfood/index.html",



embedDemo:false,



image:
"/image/projet-ohmyfood.png"


},





{
id:4,


title:
"Nina Carducci - Optimisation",



description:
"Refonte SEO et optimisation des performances d'un site de photographe.",



tags:[
"SEO",
"Lighthouse",
"Accessibilité",
"Performance"
],



context:
"Projet d'optimisation comprenant audit, corrections et mesures des gains.",



objectives:
"Améliorer le référencement, la vitesse et l'accessibilité.",



results:
"Score Lighthouse supérieur à 90, images optimisées, balises meta et données structurées.",



improvements:
"Ajout d'un blog et suivi Analytics pour améliorer la visibilité.",



gains:{

speed:
"Optimisation Performance avec compression WebP et lazy loading",

seo:
"Balises meta, Open Graph, sitemap XML et données structurées",

ergonomics:
"Navigation améliorée et formulaire accessible",

mobile:
"Interface responsive adaptée aux appareils mobiles",

visibility:
"Amélioration du référencement naturel"

},



repoLink:
"https://github.com/KOUAMLAN/nina-carducci-optimise",



demoLink:
"/demos/nina/index.html",



embedDemo:false,



image:
"/image/projet-nina.png"


}


];







export const SOCIAL_STRATEGY_X = {


info_text: {

daily:
"Publiez régulièrement pour développer votre visibilité.",

tip:
"Variez vos contenus entre expertise technique, projets et conseils."

},





liens_promo:{


title:
"EVLE-Création — sites pensés pour les appels et les devis",


content:
"Création, sécurité et maintenance de plateformes web pour les TPE, PME, artisans, commerçants et formateurs. Un site déjà en ligne peut aussi être repris, réparé, sécurisé et fait évoluer.",


link:
"https://evle-dev.fr",


hashtags:
"#CreationDeSite #SEO #Artisan #Freelance #EVLEDEV",


cta:
"Découvrez mes projets et discutons de votre futur projet web 🚀"


},






quiz_interaction:{


question:
"Quelle technologie utilisez-vous pour vos projets web ? 👇",



options:[

"React.js ⚛️",

"Vue.js",

"Angular",

"Svelte"

],



sondage:
"Quiz / Sondage interactif"


},






thread_educatif:{


hook:
"Pourquoi React + TypeScript est un excellent choix pour les applications modernes ? 🧵👇",



points:[

"1️⃣ Typage sécurisé → réduction des erreurs",

"2️⃣ Maintenance facilitée sur le long terme",

"3️⃣ Meilleure expérience développeur",

"4️⃣ Solution adaptée aux projets évolutifs"

],



hashtags:
"#ReactJS #TypeScript #DevTips #WebDevelopment"


},






preuve_sociale:{


title:
"Cas projet : Dashboard React connecté à une API sécurisée ⚡",



content:
"Application React avec gestion d'état Redux, authentification JWT et expérience utilisateur optimisée.",



hashtags:
"#SiteVitrine #Devis #Referencement #FreelanceWeb",



cta:
"Un projet web à développer ? Contactez-moi 📩"


}


};