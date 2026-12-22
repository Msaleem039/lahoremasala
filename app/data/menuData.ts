export type MenuCategory =
  | "formules"
  | "entrees"
  | "naans"
  | "poulet"
  | "boeuf"
  | "agneau"
  | "poisson"
  | "vegetariens"
  | "biryanis"
  | "streetfood"
  | "accompagnements"
  | "desserts"
  | "boissons";

export interface DishVariant {
  id: string;
  group: string;
  name: string;
  priceDelta: number;
  available: boolean;
}

export interface DishExtra {
  id: string;
  name: string;
  price: number;
  available: boolean;
}

export interface Dish {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  /** Legacy catalog field. Customer ratings come from verified reviews, not this value. */
  rating?: number;
  image: string;
  description: string;
  slug?: string;
  available?: boolean;
  orderable?: boolean;
  stock?: number | null;
  allergens?: string;
  ingredients?: string;
  isCombo?: boolean;
  variants?: DishVariant[];
  extras?: DishExtra[];
  reviewAverage?: number | null;
  reviewCount?: number;
  relatedIds?: string[];
}

export const CATEGORIES: { slug: MenuCategory | "all"; label: string }[] = [
  { slug: "all", label: "All" },
  { slug: "formules", label: "Formules spéciales" },
  { slug: "entrees", label: "Entrées" },
  { slug: "naans", label: "Naans" },
  { slug: "poulet", label: "Plats poulet" },
  { slug: "boeuf", label: "Plats bœuf" },
  { slug: "agneau", label: "Plats agneau" },
  { slug: "poisson", label: "Plats poisson" },
  { slug: "vegetariens", label: "Plats végétariens" },
  { slug: "biryanis", label: "Biryani" },
  { slug: "streetfood", label: "Street food" },
  { slug: "accompagnements", label: "Accompagnements" },
  { slug: "desserts", label: "Desserts" },
  { slug: "boissons", label: "Boissons" },
];

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const DECOUVERTE =
  "Pour 1 personne : 1 Butter Chicken (morceaux de poulet dans une sauce douce à la tomate et à la crème), 1 portion de riz basmati blanc, 1 samosa végétarien croustillant et 1 boisson 33 cl au choix.";
const GOURMET =
  "Pour 2 personnes : 1 plat au choix entre Chicken Tikka Masala (poulet en sauce tomate épicée) et Chicken Achari (poulet aux épices et saveurs acidulées), 1 portion de riz basmati blanc, 4 pakoras végétariens et 1 boisson 33 cl au choix.";
const DUO =
  "Pour 2 personnes : 2 currys de poulet au choix parmi les plats proposés, 2 portions de riz basmati blanc, 2 samosas végétariens croustillants et 2 boissons 33 cl au choix.";

const SOLO_DEAL =
  "Pour 1 personne : choisissez un plat poulet, une entrée et une boisson 33 cl. Riz basmati inclus.";
const VEG_DEAL =
  "Pour 1 personne : choisissez un plat végétarien, une entrée et une boisson 33 cl. Riz basmati inclus.";
const DUO_DEAL =
  "Pour 2 personnes : choisissez deux plats poulet, une entrée et deux boissons 33 cl. Riz basmati inclus.";

function choices(dealId: string, group: string, slug: string, items: [string, string, number][]): DishVariant[] {
  return items.map(([id, name, priceDelta]) => ({
    id: `${dealId}-${slug}-${id}`,
    group,
    name,
    priceDelta,
    available: true,
  }));
}

const CHICKEN_CHOICES: [string, string, number][] = [
  ["butter", "Butter Chicken", 0],
  ["tikka", "Poulet Tikka Masala", 0],
  ["masala", "Chicken Masala", 0],
  ["korma", "Chicken Shahi Korma", 0],
  ["karahi", "Chicken Karahi", 0],
  ["madras", "Chicken Madras", 0],
  ["achari", "Chicken Achari", 0.6],
  ["bhuna", "Chicken Bhuna", 1.1],
];

const VEG_CHOICES: [string, string, number][] = [
  ["dal", "Masala Dal", 0],
  ["mix", "Mix Vegetables", 0],
  ["palak", "Palak Paneer", 0.5],
  ["biryani", "Biryani végétarien", 1],
];

const STARTER_CHOICES: [string, string, number][] = [
  ["samosa", "Samosas végétariens", 0],
  ["pakora", "Pakoras végétariens", 1],
];

const DRINK_CHOICES: [string, string, number][] = [
  ["coca", "Coca-Cola", 0],
  ["sprite", "Sprite", 0],
  ["eau", "Eau", 0],
  ["lassi", "Lassi mangue", 1],
];

export const DISHES: Dish[] = [
  {
    id: "fo-1",
    name: "Menu Découverte Lahore",
    category: "formules",
    price: 22.9,
    image: "/menu/decouverte.jpg",
    description: DECOUVERTE,
    isCombo: true,
  },
  {
    id: "fo-2",
    name: "Menu Découverte Gourmande",
    category: "formules",
    price: 37,
    image: "/menu/gourmande.jpg",
    description: GOURMET,
    isCombo: true,
  },
  {
    id: "fo-3",
    name: "Formule Duo Lahore",
    category: "formules",
    price: 37,
    image: "/menu/duo.jpg",
    description: DUO,
    isCombo: true,
  },
  {
    id: "deal-solo",
    slug: "formule-solo",
    name: "Formule Solo",
    category: "formules",
    price: 19.9,
    image: "/menu/decouverte.jpg",
    description: SOLO_DEAL,
    isCombo: true,
    variants: [
      ...choices("deal-solo", "Plat", "plat", CHICKEN_CHOICES),
      ...choices("deal-solo", "Entrée", "entree", STARTER_CHOICES),
      ...choices("deal-solo", "Boisson", "boisson", DRINK_CHOICES),
    ],
  },
  {
    id: "deal-veg",
    slug: "formule-vegetarienne",
    name: "Formule Végétarienne",
    category: "formules",
    price: 16.9,
    image: "/menu/mix-vegetables.jpg",
    description: VEG_DEAL,
    isCombo: true,
    variants: [
      ...choices("deal-veg", "Plat", "plat", VEG_CHOICES),
      ...choices("deal-veg", "Entrée", "entree", STARTER_CHOICES),
      ...choices("deal-veg", "Boisson", "boisson", DRINK_CHOICES),
    ],
  },
  {
    id: "deal-duo",
    slug: "formule-duo",
    name: "Formule Duo",
    category: "formules",
    price: 34.9,
    image: "/menu/duo.jpg",
    description: DUO_DEAL,
    isCombo: true,
    variants: [
      ...choices("deal-duo", "Plat 1", "plat1", CHICKEN_CHOICES),
      ...choices("deal-duo", "Plat 2", "plat2", CHICKEN_CHOICES),
      ...choices("deal-duo", "Entrée", "entree", STARTER_CHOICES),
      ...choices("deal-duo", "Boisson 1", "boisson1", DRINK_CHOICES),
      ...choices("deal-duo", "Boisson 2", "boisson2", DRINK_CHOICES),
    ],
  },
  {
    id: "sp-1",
    name: "Butter Chicken",
    category: "poulet",
    price: 15.9,
    image: "/menu/butter-chicken.jpg",
    description: "Blanc de poulet, sauce au beurre, crème fraîche, noix de cajou et cumin. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "pk-2",
    name: "Poulet Tikka Masala",
    category: "poulet",
    price: 15.9,
    image: "/menu/tikka-masala.jpg",
    description: "Poulet tikka à la sauce du garam masala, épices traditionnelles indiennes, oignons, coriandre, tomates, gingembre, poivrons et citron. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "pk-3",
    name: "Chicken Masala",
    category: "poulet",
    price: 15.9,
    image: "/menu/chicken-masala.jpg",
    description: "Poulet grillé à la sauce tomate épicée, tomates fraîches, oignons et épices indiennes. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "pk-4",
    name: "Chicken Shahi Korma",
    category: "poulet",
    price: 15.9,
    image: "/menu/shahi-korma.jpg",
    description: "Morceaux de poulet désossés, préparés dans une sauce à base de crème fraîche, avec amandes et noix de cajou. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "pk-5",
    name: "Chicken Karahi",
    category: "poulet",
    price: 15.9,
    image: img("photo-1574484284002-952d92456975"),
    description: "Poulet cuisiné façon karahi.",
  },
  {
    id: "pk-6",
    name: "Chicken Madras",
    category: "poulet",
    price: 15.9,
    image: img("photo-1585937421612-70a008356fbe"),
    description: "Poulet dans une sauce madras.",
  },
  {
    id: "pk-7",
    name: "Chicken Achari",
    category: "poulet",
    price: 16.5,
    image: img("photo-1565557623262-b51c2513a641"),
    description: "Poulet aux épices et saveurs acidulées.",
  },
  {
    id: "pk-8",
    name: "Chicken Bhuna",
    category: "poulet",
    price: 17,
    image: img("photo-1545247181-516773cae754"),
    description: "Poulet bhuna, sauce réduite et épicée.",
  },
  {
    id: "by-1",
    name: "Biryani",
    category: "biryanis",
    price: 17,
    image: "/menu/biryani.jpg",
    description: "Morceaux de poulet, coriandre fraîche, oignons, poivrons et épices spéciales biryani.",
  },
  {
    id: "by-2",
    name: "Biryani Végétarien",
    category: "biryanis",
    price: 16,
    image: "/menu/biryani-veg.jpg",
    description: "Riz basmati aux légumes de saison, pommes de terre, oignons, gingembre, poivrons et épices spéciales biryani.",
  },
  {
    id: "vg-1",
    name: "Masala Dal",
    category: "vegetariens",
    price: 14.5,
    image: "/menu/masala-dal.jpg",
    description: "Lentilles, gingembre, tomates fraîches, coriandre fraîche et épices indiennes. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "vg-2",
    name: "Mix Vegetables",
    category: "vegetariens",
    price: 14.5,
    image: "/menu/mix-vegetables.jpg",
    description: "Mélange de légumes frais de saison et épices indiennes. Servi avec 1 barquette de riz basmati blanc.",
  },
  {
    id: "vg-3",
    name: "Palak Paneer",
    category: "vegetariens",
    price: 15,
    image: img("photo-1585937421612-70a008356fbe"),
    description: "Épinards et paneer.",
  },
  {
    id: "en-1",
    name: "Samosas végétariens",
    category: "entrees",
    price: 4,
    image: "/menu/samosas.jpg",
    description: "Beignets farcis aux pommes de terre. 2 pièces.",
  },
  {
    id: "en-2",
    name: "Pakoras végétariens",
    category: "entrees",
    price: 5,
    image: "/menu/pakora.jpg",
    description: "Beignets aux légumes. 3 pièces.",
  },
  {
    id: "na-3",
    name: "Cheese Naan",
    category: "naans",
    price: 3.5,
    image: img("photo-1601050690597-df0568f70950"),
    description: "Soft tandoor naan stuffed with melted cheese.",
  },
  {
    id: "bo-4",
    name: "Boisson 33 cl",
    category: "boissons",
    price: 2.5,
    image: img("photo-1554866585-cd94860890b7"),
    description: "Chilled soft drink, 33 cl.",
  },
  {
    id: "p-65679471",
    name: "Coca-Cola Zéro",
    category: "boissons",
    price: 2.5,
    image: img("photo-1554866585-cd94860890b7"),
    description: "Coca-Cola Zéro, 33 cl.",
  },
  {
    id: "p-65811323",
    name: "Perrier",
    category: "boissons",
    price: 2.5,
    image: img("photo-1523362628745-0c100150b504"),
    description: "Perrier, chilled sparkling water.",
  },
  {
    id: "p-65898047",
    name: "7UP",
    category: "boissons",
    price: 2.5,
    image: img("photo-1629203851122-3726ecdf080e"),
    description: "7UP, 33 cl.",
  },
  {
    id: "p-65992819",
    name: "Oasis Tropical",
    category: "boissons",
    price: 2.5,
    image: img("photo-1622597467836-f3285f2131b8"),
    description: "Oasis Tropical, 33 cl.",
  },
];

export const MENU_ITEMS = DISHES;
export const ALL_MENU_DISHES = DISHES;

const CATEGORY_TEXT: Record<string, { en: string; fr: string }> = {
  all: { en: "All", fr: "Tout" },
  formules: { en: "Special menus", fr: "Formules spéciales" },
  entrees: { en: "Starters", fr: "Entrées" },
  naans: { en: "Naan breads", fr: "Naans" },
  poulet: { en: "Chicken dishes", fr: "Plats poulet" },
  boeuf: { en: "Beef dishes", fr: "Plats bœuf" },
  agneau: { en: "Lamb dishes", fr: "Plats agneau" },
  poisson: { en: "Fish dishes", fr: "Plats poisson" },
  vegetariens: { en: "Vegetarian dishes", fr: "Plats végétariens" },
  biryanis: { en: "Biryani dishes", fr: "Biryani" },
  streetfood: { en: "Street food", fr: "Street food" },
  accompagnements: { en: "Side dishes", fr: "Accompagnements" },
  desserts: { en: "Desserts", fr: "Desserts" },
  boissons: { en: "Drinks", fr: "Boissons" },
};

export function categoryLabel(slug: string, lang: "en" | "fr" = "fr") {
  return CATEGORY_TEXT[slug]?.[lang] ?? CATEGORIES.find((category) => category.slug === slug)?.label ?? slug.replace(/-/g, " ");
}

const DESCRIPTION_PAIRS: [string, string][] = [
  [
    "For 1 person: 1 Butter Chicken (chicken pieces in a mild tomato and cream sauce), 1 portion of white basmati rice, 1 crisp vegetarian samosa and 1 drink 33 cl of your choice.",
    DECOUVERTE,
  ],
  [
    "For 2 people: 1 dish chosen between Chicken Tikka Masala (chicken in a spiced tomato sauce) and Chicken Achari (chicken with spices and a tangy flavour), 1 portion of white basmati rice, 4 vegetarian pakoras and 1 drink 33 cl of your choice.",
    GOURMET,
  ],
  [
    "For 2 people: 2 chicken curries of your choice from the dishes on the menu, 2 portions of white basmati rice, 2 crisp vegetarian samosas and 2 drinks 33 cl of your choice.",
    DUO,
  ],
  ["For 1 person: choose a chicken dish, a starter and a 33 cl drink. Basmati rice included.", SOLO_DEAL],
  ["For 1 person: choose a vegetarian dish, a starter and a 33 cl drink. Basmati rice included.", VEG_DEAL],
  ["For 2 people: choose two chicken dishes, a starter and two 33 cl drinks. Basmati rice included.", DUO_DEAL],
  ["Chicken breast in a butter sauce with cream, cashews and cumin. Served with 1 portion of white basmati rice.", "Blanc de poulet, sauce au beurre, crème fraîche, noix de cajou et cumin. Servi avec 1 barquette de riz basmati blanc."],
  ["Tikka chicken in a garam masala sauce with onion, coriander, tomato, ginger, pepper and lemon. Served with 1 portion of white basmati rice.", "Poulet tikka à la sauce du garam masala, épices traditionnelles indiennes, oignons, coriandre, tomates, gingembre, poivrons et citron. Servi avec 1 barquette de riz basmati blanc."],
  ["Grilled chicken in a spiced tomato sauce with fresh tomatoes, onion and Indian spices. Served with 1 portion of white basmati rice.", "Poulet grillé à la sauce tomate épicée, tomates fraîches, oignons et épices indiennes. Servi avec 1 barquette de riz basmati blanc."],
  ["Boneless chicken in a cream sauce with almonds and cashews. Served with 1 portion of white basmati rice.", "Morceaux de poulet désossés, préparés dans une sauce à base de crème fraîche, avec amandes et noix de cajou. Servi avec 1 barquette de riz basmati blanc."],
  ["Chicken cooked karahi style.", "Poulet cuisiné façon karahi."],
  ["Chicken in a madras sauce.", "Poulet dans une sauce madras."],
  ["Chicken with spices and a tangy flavour.", "Poulet aux épices et saveurs acidulées."],
  ["Bhuna chicken in a reduced spiced sauce.", "Poulet bhuna, sauce réduite et épicée."],
  ["Chicken, fresh coriander, onion, pepper and biryani spices.", "Morceaux de poulet, coriandre fraîche, oignons, poivrons et épices spéciales biryani."],
  ["Basmati rice with seasonal vegetables, potato, onion, ginger, pepper and biryani spices.", "Riz basmati aux légumes de saison, pommes de terre, oignons, gingembre, poivrons et épices spéciales biryani."],
  ["Lentils, ginger, fresh tomatoes, fresh coriander and Indian spices. Served with 1 portion of white basmati rice.", "Lentilles, gingembre, tomates fraîches, coriandre fraîche et épices indiennes. Servi avec 1 barquette de riz basmati blanc."],
  ["Seasonal vegetables and Indian spices. Served with 1 portion of white basmati rice.", "Mélange de légumes frais de saison et épices indiennes. Servi avec 1 barquette de riz basmati blanc."],
  ["Spinach and paneer.", "Épinards et paneer."],
  ["Potato-filled fritters. 2 pieces.", "Beignets farcis aux pommes de terre. 2 pièces."],
  ["Vegetable fritters. 3 pieces.", "Beignets aux légumes. 3 pièces."],
  ["Soft tandoor naan stuffed with melted cheese.", "Naan tandoor garni de fromage fondu."],
  ["Chilled soft drink, 33 cl.", "Boisson fraîche 33 cl."],
  ["Coca-Cola Zéro, 33 cl.", "Coca-Cola Zéro, 33 cl."],
  ["Perrier, chilled sparkling water.", "Perrier, eau gazeuse fraîche."],
  ["7UP, 33 cl.", "7UP, 33 cl."],
  ["Oasis Tropical, 33 cl.", "Oasis Tropical, 33 cl."],
];

export function dishDescription(description: string, lang: "en" | "fr") {
  const pair = DESCRIPTION_PAIRS.find(([en, fr]) => description === en || description === fr);
  if (!pair) return description;
  return lang === "fr" ? pair[1] : pair[0];
}

const NAME_PAIRS: [string, string][] = [
  ["Lahore Discovery Menu", "Menu Découverte Lahore"],
  ["Gourmet Discovery Menu", "Menu Découverte Gourmande"],
  ["Lahore Duo Menu", "Formule Duo Lahore"],
  ["Solo Menu", "Formule Solo"],
  ["Vegetarian Menu", "Formule Végétarienne"],
  ["Duo Menu", "Formule Duo"],
  ["Butter Chicken", "Butter Chicken"],
  ["Chicken Tikka Masala", "Poulet Tikka Masala"],
  ["Chicken Masala", "Chicken Masala"],
  ["Chicken Shahi Korma", "Chicken Shahi Korma"],
  ["Chicken Karahi", "Chicken Karahi"],
  ["Chicken Madras", "Chicken Madras"],
  ["Chicken Achari", "Chicken Achari"],
  ["Chicken Bhuna", "Chicken Bhuna"],
  ["Biryani", "Biryani"],
  ["Vegetable Biryani", "Biryani Végétarien"],
  ["Masala Dal", "Masala Dal"],
  ["Mixed Vegetables", "Mix Vegetables"],
  ["Palak Paneer", "Palak Paneer"],
  ["Vegetarian Samosas", "Samosas végétariens"],
  ["Vegetarian Pakoras", "Pakoras végétariens"],
  ["Cheese Naan", "Cheese Naan"],
  ["Soft drink 33 cl", "Boisson 33 cl"],
  ["Coca-Cola Zero", "Coca-Cola Zéro"],
  ["Perrier", "Perrier"],
  ["7UP", "7UP"],
  ["Oasis Tropical", "Oasis Tropical"],
];

export function dishName(name: string, lang: "en" | "fr") {
  const pair = NAME_PAIRS.find(([en, fr]) => name === en || name === fr);
  if (!pair) return name;
  return lang === "fr" ? pair[1] : pair[0];
}

export function dishesByCategory(slug: string) {
  if (slug === "all") return DISHES;
  return DISHES.filter((dish) => dish.category === slug);
}

export function dishSlug(dish: { id: string; name: string; slug?: string }) {
  if (dish.slug) return dish.slug;
  const base = dish.name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || dish.id;
}

export function dishPath(dish: { id: string; name: string; slug?: string }) {
  return `/plat/${dishSlug(dish)}`;
}
