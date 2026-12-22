export type PagePhoto = {
  src: string;
  alt: string;
};

const PHOTO = {
  hero: {
    src: "/image/hero-lcp.webp",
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
    src: "/image/carte-artisan-reel.webp",
    alt: "Plombier en intervention sous un évier",
  },
  commercant: {
    src: "/image/carte-commercant-reel.webp",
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
    src: "/image/carte-catalogue-reel.webp",
    alt: "Pièce de vie claire avec canapé et table en bois",
  },
  photographe: {
    src: "/image/carte-photographe-reel.jpg",
    alt: "Photographe regardant l’écran de son appareil",
  },
  realisationEvle: {
    src: "/image/realisation-evle.webp",
    alt: "Capture de l’accueil du site EVLE-Création",
  },
} as const;

export const HOME_PHOTOS: PagePhoto[] = [PHOTO.hero, PHOTO.realisationEvle];

const PAGE_PHOTOS: Record<string, PagePhoto[]> = {
  "/creation": [PHOTO.siteInternet, PHOTO.siteWeb, PHOTO.vitrine],
  "/reprise": [PHOTO.reprise],
  "/maintenance": [PHOTO.maintenance],
  "/securite": [PHOTO.realisationEvle],
  "/ecommerce": [PHOTO.ecommerce, PHOTO.catalogue],
  "/site-internet-artisan": [PHOTO.artisan],
  "/refonte-de-site-internet": [PHOTO.parlons],
  "/formation": [PHOTO.formateur],
  "/referencement": [PHOTO.vitrine],
  "/webdesigner": [PHOTO.siteWeb],
  "/creation-de-site-internet-pour-artisans": [PHOTO.artisan, PHOTO.hero],
  "/site-internet-commercant": [PHOTO.commercant, PHOTO.ecommerce],
  "/creation-de-site-internet-pour-formateurs": [PHOTO.formateur],
  "/tarifs": [PHOTO.tarifs],
};

export function photosForPath(path: string): PagePhoto[] {
  return PAGE_PHOTOS[path] ?? [];
}
