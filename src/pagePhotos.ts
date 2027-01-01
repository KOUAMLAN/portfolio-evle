export type PagePhoto = {
  src: string;
  alt: string;
};

const PHOTO = {
  hero: {
    src: "/image/hero-lcp.webp",
    alt: "Électricien en intervention sur un tableau électrique",
  },
  siteInternet: {
    src: "/image/accueil-site-internet.webp",
    alt: "Vitrine d’une boulangerie avec des pains",
  },
  siteWeb: {
    src: "/image/accueil-site-web.webp",
    alt: "Mains utilisant un ordinateur portable",
  },
  vitrine: {
    src: "/image/accueil-site-vitrine.webp",
    alt: "Intérieur d’un commerce avec des vêtements en rayon",
  },
  ecommerce: {
    src: "/image/accueil-ecommerce.webp",
    alt: "Étal de fruits et légumes dans un commerce",
  },
  maintenance: {
    src: "/image/accueil-maintenance.webp",
    alt: "Réparation d’un appareil électronique",
  },
  parlons: {
    src: "/image/accueil-parlons.webp",
    alt: "Deux personnes travaillant autour d’ordinateurs et d’un carnet",
  },
  tarifs: {
    src: "/image/accueil-tarifs.webp",
    alt: "Paiement au comptoir d’un commerce",
  },
  artisan: {
    src: "/image/carte-artisan-reel.webp",
    alt: "Électricien en intervention sur un tableau électrique",
  },
  commercant: {
    src: "/image/accueil-site-vitrine.webp",
    alt: "Intérieur d’un commerce avec des vêtements en rayon",
  },
  formateur: {
    src: "/image/carte-formateur-reel.webp",
    alt: "Formateur devant un groupe d’adultes en salle",
  },
  reprise: {
    src: "/image/reprise-avant-apres.webp",
    alt: "Écran de téléphone avant et après la reprise d’un site",
  },
  catalogue: {
    src: "/image/carte-catalogue-reel.webp",
    alt: "Chambre meublée présentée au catalogue",
  },
  photographe: {
    src: "/image/carte-photographe-reel.jpg",
    alt: "Appareil photo et objectifs posés sur une table",
  },
  realisationEvle: {
    src: "/image/realisation-evle.webp",
    alt: "Le site EVLE-Création affiché sur un ordinateur portable et un téléphone",
  },
} as const;

export const HOME_PHOTOS: PagePhoto[] = [PHOTO.hero, PHOTO.realisationEvle];

const PAGE_PHOTOS: Record<string, PagePhoto[]> = {
  "/creation": [PHOTO.vitrine],
  "/reprise": [PHOTO.reprise],
  "/maintenance": [PHOTO.maintenance],
  "/securite": [PHOTO.realisationEvle],
  "/ecommerce": [PHOTO.ecommerce],
  "/site-internet-artisan": [PHOTO.artisan],
  "/refonte-de-site-internet": [PHOTO.reprise],
  "/formation": [PHOTO.formateur],
  "/creation-de-site-internet-la-charite-sur-loire": [PHOTO.realisationEvle],
  "/referencement": [PHOTO.vitrine],
  "/webdesigner": [PHOTO.siteWeb],
  "/creation-de-site-internet-pour-artisans": [PHOTO.artisan],
  "/site-internet-commercant": [PHOTO.commercant, PHOTO.ecommerce],
  "/creation-de-site-internet-pour-formateurs": [PHOTO.formateur],
  "/tarifs": [PHOTO.tarifs],
  "/questions": [PHOTO.realisationEvle],
  "/avis": [PHOTO.realisationEvle],
  "/confidentialite": [PHOTO.realisationEvle],
  "/mentions-legales": [PHOTO.realisationEvle],
  "/message-envoye": [PHOTO.realisationEvle],
  "/404": [PHOTO.realisationEvle],
  "/demos/page-de-commande": [PHOTO.realisationEvle],
};

export function photosForPath(path: string): PagePhoto[] {
  return PAGE_PHOTOS[path] ?? [];
}
