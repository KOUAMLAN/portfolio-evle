export type Ingredient = {
  id: string;
  nom: string;
  base: boolean;
};

export type Plat = {
  id: string;
  nom: string;
  detail: string;
  prix: string;
  image: string;
  ingredients: Ingredient[];
};

export type CategorieMenu = {
  titre: string;
  name: string;
  plats: Plat[];
};

export type RestaurantOmf = {
  slug: string;
  nom: string;
  quartier: string;
  nouveau: boolean;
  carte: string;
  pageImage: string;
  altCarte: string;
  altPage: string;
  menu: CategorieMenu[];
};

const IMG = "/demos/ohmyfood/assets/images/restaurants";
const PHOTO_REELLE = "/demos/metiers/restaurant/assets/images/photo-reelle.jpg";
const PRIX = "prix à renseigner";

export const LOGO_OHMYFOOD = "/demos/ohmyfood/assets/images/logo/ohmyfood@2x.svg";

export const MARQUE_DEMO = "faits maison";

function ingredients(platId: string, bases: string[], extras: string[]): Ingredient[] {
  return [
    ...bases.map((nom, index) => ({ id: `${platId}-b${index}`, nom, base: true })),
    ...extras.map((nom, index) => ({ id: `${platId}-x${index}`, nom, base: false })),
  ];
}

function plat(
  id: string,
  nom: string,
  detail: string,
  image: string,
  bases: string[],
  extras: string[]
): Plat {
  return {
    id,
    nom,
    detail,
    prix: PRIX,
    image,
    ingredients: ingredients(id, bases, extras),
  };
}

export const RESTAURANTS: RestaurantOmf[] = [
  {
    slug: "assiettes_du_jour",
    nom: "Assiettes du jour",
    quartier: "Plats faits maison",
    nouveau: true,
    carte: `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`,
    pageImage: `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`,
    altCarte: "Assiette dressée, exemple de plat fait maison",
    altPage: "Exemple d’assiette du jour préparée à domicile",
    menu: [
      {
        titre: "Entrées",
        name: "starter-choice",
        plats: [
          plat("adj-e1", "Velouté de saison", "Légumes du moment, exemple de carte", `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`, ["Légumes du moment", "Bouillon"], ["Crème", "Croûtons", "Herbes"]),
          plat("adj-e2", "Salade composée", "Crudités et œuf, exemple de carte", PHOTO_REELLE, ["Crudités", "Œuf"], ["Vinaigrette", "Graines", "Fromage"]),
          plat("adj-e3", "Tarte salée du jour", "Pâte maison, exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Pâte maison", "Garniture du jour"], ["Salade", "Crème", "Herbes"]),
        ],
      },
      {
        titre: "Plats",
        name: "dish-choice",
        plats: [
          plat("adj-p1", "Poulet rôti et légumes", "Assiette complète, exemple de carte", `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`, ["Poulet", "Légumes"], ["Herbes", "Sauce", "Pommes de terre"]),
          plat("adj-p2", "Poisson et riz", "Selon arrivage, exemple de carte", PHOTO_REELLE, ["Poisson", "Riz"], ["Citron", "Légumes", "Sauce"]),
          plat("adj-p3", "Plat végétarien", "Céréales et légumes, exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Céréales", "Légumes"], ["Herbes", "Sauce", "Graines"]),
        ],
      },
      {
        titre: "Desserts",
        name: "dessert-choice",
        plats: [
          plat("adj-d1", "Fruit de saison", "Selon arrivage, exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Fruit de saison"], ["Coulis", "Menthe"]),
          plat("adj-d2", "Yaourt et coulis", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Yaourt", "Coulis"], ["Fruits", "Miel"]),
          plat("adj-d3", "Gâteau du jour", "Préparé à domicile, exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Gâteau du jour"], ["Crème", "Coulis"]),
        ],
      },
    ],
  },
  {
    slug: "plats_a_partager",
    nom: "Plats à partager",
    quartier: "Pour la table",
    nouveau: true,
    carte: `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`,
    pageImage: `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`,
    altCarte: "Plat à partager, exemple de préparation à domicile",
    altPage: "Exemple de plat à partager fait maison",
    menu: [
      {
        titre: "Entrées",
        name: "starter-choice",
        plats: [
          plat("pap-e1", "Cake salé", "À trancher, exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Cake salé"], ["Salade", "Sauce"]),
          plat("pap-e2", "Houmous et pain", "Exemple de carte", PHOTO_REELLE, ["Houmous", "Pain"], ["Huile", "Épices", "Crudités"]),
          plat("pap-e3", "Œufs mimosa", "Exemple de carte", `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`, ["Œufs", "Mayonnaise"], ["Herbes", "Paprika"]),
        ],
      },
      {
        titre: "Plats",
        name: "dish-choice",
        plats: [
          plat("pap-p1", "Lasagnes maison", "Plat familial, exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Pâtes", "Sauce", "Fromage"], ["Salade", "Herbes"]),
          plat("pap-p2", "Tajine de légumes", "Exemple de carte", PHOTO_REELLE, ["Légumes", "Épices"], ["Semoule", "Herbes", "Fruits secs"]),
          plat("pap-p3", "Gratin dauphinois", "Exemple de carte", `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`, ["Pommes de terre", "Crème"], ["Fromage", "Muscade"]),
        ],
      },
      {
        titre: "Desserts",
        name: "dessert-choice",
        plats: [
          plat("pap-d1", "Tarte aux pommes", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Pâte", "Pommes"], ["Crème", "Cannelle"]),
          plat("pap-d2", "Crème dessert", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Crème dessert"], ["Coulis", "Copeaux"]),
          plat("pap-d3", "Salade de fruits", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Fruits"], ["Menthe", "Sirop"]),
        ],
      },
    ],
  },
  {
    slug: "douceurs_maison",
    nom: "Douceurs maison",
    quartier: "Goûter et dessert",
    nouveau: false,
    carte: `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`,
    pageImage: `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`,
    altCarte: "Dessert dressé, exemple de douceur maison",
    altPage: "Exemple de dessert préparé à domicile",
    menu: [
      {
        titre: "Entrées",
        name: "starter-choice",
        plats: [
          plat("dm-e1", "Compote maison", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Fruits cuits"], ["Cannelle", "Yaourt"]),
          plat("dm-e2", "Fromage blanc", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Fromage blanc"], ["Miel", "Fruits"]),
          plat("dm-e3", "Brochette de fruits", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Fruits"], ["Coulis", "Menthe"]),
        ],
      },
      {
        titre: "Plats",
        name: "dish-choice",
        plats: [
          plat("dm-p1", "Cookies du jour", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Cookies"], ["Pépites", "Noix"]),
          plat("dm-p2", "Moelleux au chocolat", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Moelleux", "Chocolat"], ["Crème", "Coulis"]),
          plat("dm-p3", "Far Breton", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Far", "Pruneaux"], ["Crème"]),
        ],
      },
      {
        titre: "Desserts",
        name: "dessert-choice",
        plats: [
          plat("dm-d1", "Tarte citron", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Pâte", "Citron"], ["Meringue", "Zestes"]),
          plat("dm-d2", "Riz au lait", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Riz", "Lait"], ["Vanille", "Caramel"]),
          plat("dm-d3", "Tiramisu maison", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Crème", "Café"], ["Cacao", "Biscuits"]),
        ],
      },
    ],
  },
  {
    slug: "menus_de_fete",
    nom: "Menus de fête",
    quartier: "Sur commande",
    nouveau: false,
    carte: `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`,
    pageImage: `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`,
    altCarte: "Plat de fête, exemple de commande à domicile",
    altPage: "Exemple de menu de fête préparé à domicile",
    menu: [
      {
        titre: "Entrées",
        name: "starter-choice",
        plats: [
          plat("mdf-e1", "Verrine de saison", "Exemple de carte", `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`, ["Préparation de saison"], ["Herbes", "Croquant"]),
          plat("mdf-e2", "Feuilleté apéritif", "Exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Feuilleté"], ["Sauce", "Salade"]),
          plat("mdf-e3", "Salade festive", "Exemple de carte", PHOTO_REELLE, ["Salade", "Garniture"], ["Vinaigrette", "Fruits secs"]),
        ],
      },
      {
        titre: "Plats",
        name: "dish-choice",
        plats: [
          plat("mdf-p1", "Rôti et garniture", "Sur commande, exemple de carte", `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`, ["Rôti", "Garniture"], ["Sauce", "Légumes"]),
          plat("mdf-p2", "Poisson en croûte", "Sur commande, exemple de carte", PHOTO_REELLE, ["Poisson", "Croûte"], ["Sauce", "Légumes"]),
          plat("mdf-p3", "Menu végétarien de fête", "Sur commande, exemple de carte", `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, ["Légumes", "Céréales"], ["Sauce", "Herbes"]),
        ],
      },
      {
        titre: "Desserts",
        name: "dessert-choice",
        plats: [
          plat("mdf-d1", "Bûche ou gâteau", "Selon la période, exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Bûche ou gâteau"], ["Crème", "Décor"]),
          plat("mdf-d2", "Assiette de mignardises", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Mignardises"], ["Fruits", "Chocolat"]),
          plat("mdf-d3", "Tarte fine aux fruits", "Exemple de carte", `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, ["Pâte", "Fruits"], ["Crème", "Nappage"]),
        ],
      },
    ],
  },
];

export const PLATS_DU_MOMENT = [
  {
    nom: "Poulet rôti et légumes",
    detail: "Assiette du jour, préparation à domicile",
    carte: "Assiettes du jour",
    slug: "assiettes_du_jour",
    platId: "adj-p1",
    image: `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`,
  },
  {
    nom: "Lasagnes maison",
    detail: "Plat à partager, pour plusieurs personnes",
    carte: "Plats à partager",
    slug: "plats_a_partager",
    platId: "pap-p1",
    image: `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`,
  },
  {
    nom: "Tarte aux pommes",
    detail: "Douceur maison, selon la carte d’exemple",
    carte: "Plats à partager",
    slug: "plats_a_partager",
    platId: "pap-d1",
    image: `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`,
  },
  {
    nom: "Menu de fête",
    detail: "Sur commande, délai à préciser",
    carte: "Menus de fête",
    slug: "menus_de_fete",
    platId: "mdf-p1",
    image: `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`,
  },
];

export const GALERIE = [
  { src: `${IMG}/jay-wennington-N_Y88TWmGwA-unsplash.jpg`, alt: "Assiette du jour, plat fait maison", tag: "Assiettes", position: "center" },
  { src: `${IMG}/stil-u2Lp8tXIcjw-unsplash.jpg`, alt: "Plat à partager préparé à domicile", tag: "Partager", position: "center" },
  { src: `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, alt: "Douceur maison dressée", tag: "Douceurs", position: "center" },
  { src: `${IMG}/louis-hansel-shotsoflouis-qNBGVyOCY8Q-unsplash.jpg`, alt: "Plat de fête, exemple de commande", tag: "Fête", position: "center" },
  { src: PHOTO_REELLE, alt: "Assiette dressée, exemple de plat préparé à domicile", tag: "Assiettes", position: "center" },
  { src: `${IMG}/toa-heftiba-DQKerTsQwi0-unsplash.jpg`, alt: "Dessert servi, préparation à domicile", tag: "Douceurs", position: "70% 40%" },
];

export const OCCASIONS = [
  {
    id: "quotidien",
    label: "Tous les jours",
    slug: "assiettes_du_jour",
    texte: "Une assiette du jour, pour un repas simple préparé à domicile.",
  },
  {
    id: "partager",
    label: "À partager",
    slug: "plats_a_partager",
    texte: "Un plat pour plusieurs personnes, à composer selon la carte d’exemple.",
  },
  {
    id: "douceur",
    label: "Pause sucrée",
    slug: "douceurs_maison",
    texte: "Une douceur maison, pour le goûter ou la fin de repas.",
  },
  {
    id: "fete",
    label: "Jour de fête",
    slug: "menus_de_fete",
    texte: "Un menu de fête sur commande. Le délai reste à préciser.",
  },
] as const;

export const COORDONNEES_RESTAURANT = {
  nom: "à renseigner",
  preparation: "préparation à domicile / plats faits maison",
  adresse: "à renseigner",
  telephone: "à renseigner",
  horaires: "à renseigner",
  gps: "à renseigner",
  retrait: "à préciser",
  livraison: "à préciser",
  instagram: "à renseigner",
  youtube: "à renseigner",
};

export function trouverPlat(carte: RestaurantOmf, platId: string) {
  for (const categorie of carte.menu) {
    const platTrouve = categorie.plats.find((item) => item.id === platId);
    if (platTrouve) return { categorie: categorie.titre, plat: platTrouve };
  }
  return null;
}

export function ingredientsDeBase(platChoisi: Plat) {
  return platChoisi.ingredients.filter((item) => item.base).map((item) => item.id);
}
