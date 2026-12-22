export type PagePhoto = {
  src: string;
  alt: string;
};

const PHOTO = {
  hero: {
    src: "/image/hero-lcp.jpg",
    alt: "Artisan dans son atelier, au téléphone avec un client",
  },
  siteInternet: {
    src: "/image/accueil-site-internet.jpg",
    alt: "Boulanger dans sa boutique, face à une cliente",
  },
  siteWeb: {
    src: "/image/accueil-site-web.jpg",
    alt: "Artisan consultant son téléphone à côté d’un ordinateur portable",
  },
  vitrine: {
    src: "/image/accueil-site-vitrine.jpg",
    alt: "Cliente devant la vitrine d’un commerce",
  },
  ecommerce: {
    src: "/image/accueil-ecommerce.jpg",
    alt: "Commerçante préparant un colis de produits",
  },
  maintenance: {
    src: "/image/accueil-maintenance.jpg",
    alt: "Artisan notant des informations près d’un ordinateur portable",
  },
  parlons: {
    src: "/image/accueil-parlons.jpg",
    alt: "Artisan au téléphone, un carnet ouvert sur l’établi",
  },
  tarifs: {
    src: "/image/accueil-tarifs.jpg",
    alt: "Commerçante remettant un document à un client au comptoir",
  },
  artisan: {
    src: "/image/carte-artisan-reel.jpg",
    alt: "Plombier en intervention sous un évier",
  },
  commercant: {
    src: "/image/carte-commercant-reel.jpg",
    alt: "Commerçante remettant un document à un client",
  },
  formateur: {
    src: "/image/carte-formateur-reel.jpg",
    alt: "Formatrice devant un petit groupe en salle",
  },
  reprise: {
    src: "/image/carte-reprise-reel.jpg",
    alt: "Commerçante regardant son téléphone au comptoir",
  },
  catalogue: {
    src: "/image/carte-catalogue-reel.jpg",
    alt: "Pièce de vie claire avec canapé et table en bois",
  },
  nettoyage: {
    src: "/image/carte-nettoyage-reel.jpg",
    alt: "Professionnelle du nettoyage essuyant une table",
  },
  photographe: {
    src: "/image/carte-photographe-reel.jpg",
    alt: "Photographe regardant l’écran de son appareil",
  },
  realisationEvle: {
    src: "/image/realisation-evle.jpg",
    alt: "Capture de l’accueil du site EVLE-Création",
  },
  realisationNettoyage: {
    src: "/image/realisation-nettoyage.jpg",
    alt: "Capture de l’exemple de site de nettoyage",
  },
} as const;

export const HOME_PHOTOS: PagePhoto[] = [
  PHOTO.hero,
  PHOTO.siteInternet,
  PHOTO.siteWeb,
  PHOTO.vitrine,
  PHOTO.ecommerce,
  PHOTO.parlons,
  PHOTO.realisationEvle,
  PHOTO.realisationNettoyage,
];

const PAGE_PHOTOS: Record<string, PagePhoto[]> = {
  "/creation": [PHOTO.siteInternet, PHOTO.siteWeb, PHOTO.vitrine, PHOTO.hero, PHOTO.parlons],
  "/reprise": [PHOTO.reprise, PHOTO.maintenance, PHOTO.siteWeb, PHOTO.realisationEvle],
  "/maintenance": [PHOTO.maintenance, PHOTO.siteWeb, PHOTO.reprise, PHOTO.parlons],
  "/securite": [PHOTO.maintenance, PHOTO.siteWeb, PHOTO.realisationEvle, PHOTO.parlons],
  "/ecommerce": [PHOTO.ecommerce, PHOTO.catalogue, PHOTO.commercant, PHOTO.vitrine],
  "/site-internet-artisan": [PHOTO.artisan, PHOTO.hero, PHOTO.siteInternet, PHOTO.parlons],
  "/refonte-de-site-internet": [PHOTO.reprise, PHOTO.maintenance, PHOTO.realisationEvle, PHOTO.siteWeb],
  "/formation": [PHOTO.formateur, PHOTO.vitrine, PHOTO.siteWeb, PHOTO.parlons],
  "/referencement": [PHOTO.siteWeb, PHOTO.realisationEvle, PHOTO.siteInternet, PHOTO.vitrine],
  "/webdesigner": [PHOTO.siteWeb, PHOTO.commercant, PHOTO.ecommerce, PHOTO.vitrine],
  "/creation-de-site-internet-pour-artisans": [PHOTO.artisan, PHOTO.hero, PHOTO.siteInternet, PHOTO.maintenance],
  "/creation-de-site-internet-pour-formateurs": [PHOTO.formateur, PHOTO.vitrine, PHOTO.siteWeb, PHOTO.parlons],
};

export function photosForPath(path: string): PagePhoto[] {
  return PAGE_PHOTOS[path] ?? HOME_PHOTOS;
}
