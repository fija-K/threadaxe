import type { CybersigilId } from "./cybersigil-art";

export type GarmentSize = "S" | "M" | "L" | "XL";
export type GenderFit = "UNISEX" | "WOMEN" | "MEN";
export type GarmentCategory = "TEES" | "HOODIES" | "KNITS" | "DRESSES";
export type GarmentColor = "Black" | "Charcoal" | "Bone" | "White";
export type OfferHashtag = "BOGO" | "60OFF" | "THREAD10" | "PREPAID5";
export type WardrobeCategoryKey =
  | "ALL"
  | "DISTRESSED_KNITS"
  | "SKULL_SIGIL"
  | "CYBERSIGIL_HOODIES"
  | "MINI_DRESSES"
  | "BABY_TEES"
  | "STUDDED_TEES";

export type WardrobeCutoutCategory = {
  key: WardrobeCategoryKey;
  label: string;
  gender: "MEN" | "WOMEN";
  cutoutImage: string;
  altCutoutImage: string;
  subtitle: string;
};

export type SizeMeasurement = {
  size: GarmentSize;
  chestInches: number;
  lengthInches: number;
  shoulderInches: number;
  inStock: boolean;
};

export type StorefrontProduct = {
  id: string;
  slug: string;
  sku: string;
  title: string;
  subtitle: string;
  category: GarmentCategory;
  color: GarmentColor;
  wardrobeCategory: WardrobeCategoryKey;
  fitTag: string;
  genderTags: GenderFit[];
  gsm: number;
  fabric: string;
  stickerFinish: "MATTE DTF" | "CHROME FOIL";
  sigilId: CybersigilId;
  imageUrl: string;
  gallery: string[];
  offerTags: OfferHashtag[];
  rating: number;
  reviewCount: number;
  topReview: string;
  pricePaise: number;
  mrpPaise: number;
  badge?: string;
  garmentTone: "pitch" | "charcoal" | "washed";
  measurements: Record<GarmentSize, SizeMeasurement>;
  description: string;
};

export type ShoppableReel = {
  id: string;
  code: string;
  duration: string;
  modelLabel: string;
  caption: string;
  productSlug: string;
  posterImage: string;
};

export const STOREFRONT_MOCK_MODE = true;

export const WARDROBE_CATEGORIES: WardrobeCutoutCategory[] = [
  // MEN (Default)
  {
    key: "DISTRESSED_KNITS",
    label: "DISTRESSED KNITS",
    gender: "MEN",
    cutoutImage: "/images/posters/wardrobe-cutout-man-tiger.jpg",
    altCutoutImage: "/images/posters/poster-5-wardrobe-guy.jpg",
    subtitle: "FRAYED HEM // WAFFLE",
  },
  {
    key: "SKULL_SIGIL",
    label: "SKULL & SIGIL",
    gender: "MEN",
    cutoutImage: "/images/posters/poster-5-wardrobe-guy.jpg",
    altCutoutImage: "/images/posters/wardrobe-cutout-man-tiger.jpg",
    subtitle: "CHROME CROSS // HEAVY",
  },
  {
    key: "CYBERSIGIL_HOODIES",
    label: "CYBERSIGIL HOODIES",
    gender: "MEN",
    cutoutImage: "/images/posters/poster-6-male-skull-campaign.jpg",
    altCutoutImage: "/images/posters/poster-4-male-tiger-hero.jpg",
    subtitle: "380 GSM // WINTER",
  },
  // WOMEN
  {
    key: "MINI_DRESSES",
    label: "MINI DRESSES",
    gender: "WOMEN",
    cutoutImage: "/images/posters/wardrobe-cutout-woman-skeleton.jpg",
    altCutoutImage: "/images/posters/poster-7-pink-skeleton-dress.jpg",
    subtitle: "SHEER MESH // X-RAY",
  },
  {
    key: "STUDDED_TEES",
    label: "STUDDED V-NECKS",
    gender: "WOMEN",
    cutoutImage: "/images/posters/poster-2-wardrobe-girl.jpg",
    altCutoutImage: "/images/posters/poster-8-pink-studded-skull-tee.jpg",
    subtitle: "Y2K GRUNGE // CLASP",
  },
  {
    key: "BABY_TEES",
    label: "BABY TEES",
    gender: "WOMEN",
    cutoutImage: "/images/products/women-swag-tee.jpg",
    altCutoutImage: "/images/posters/poster-1-snow-hero.jpg",
    subtitle: "CROPPED // STAR PRINT",
  },
  {
    key: "CYBERSIGIL_HOODIES",
    label: "OVERSIZED HOODIES",
    gender: "WOMEN",
    cutoutImage: "/images/posters/poster-1-snow-hero.jpg",
    altCutoutImage: "/images/posters/poster-3-campaign-zip.jpg",
    subtitle: "380 GSM // UNISEX",
  },
];

export const MOCK_PRODUCTS: StorefrontProduct[] = [
  {
    id: "prod_01",
    slug: "chrome-fang-tiger-distressed-knit",
    sku: "01 // TIGER FRAYED KNIT",
    title: "CHROME TIGER KNIT",
    subtitle: "360 GSM RIBBED • FRAYED HEM",
    category: "KNITS",
    color: "Charcoal",
    wardrobeCategory: "DISTRESSED_KNITS",
    fitTag: "BOXY DROP-SHOULDER",
    genderTags: ["MEN", "UNISEX"],
    gsm: 360,
    fabric: "Heavyweight Ribbed Cotton",
    stickerFinish: "CHROME FOIL",
    sigilId: "thorn-wings",
    imageUrl: "/images/products/men-tiger-knit.jpg",
    gallery: [
      "/images/products/men-tiger-knit.jpg",
      "/images/posters/poster-4-male-tiger-hero.jpg",
      "/images/posters/wardrobe-cutout-man-tiger.jpg",
      "/images/posters/poster-10-combined-dark-mystery.jpg",
    ],
    offerTags: ["BOGO", "THREAD10", "PREPAID5"],
    rating: 4.9,
    reviewCount: 142,
    topReview: "Raw frayed hem sits super clean, heavy 360 GSM feel.",
    pricePaise: 149900,
    mrpPaise: 189900,
    badge: "MOST WANTED",
    garmentTone: "charcoal",
    measurements: {
      S: { size: "S", chestInches: 42, lengthInches: 26.5, shoulderInches: 21, inStock: true },
      M: { size: "M", chestInches: 44, lengthInches: 27.5, shoulderInches: 22, inStock: true },
      L: { size: "L", chestInches: 46, lengthInches: 28.5, shoulderInches: 23, inStock: true },
      XL: { size: "XL", chestInches: 48, lengthInches: 29.5, shoulderInches: 24, inStock: true },
    },
    description:
      "Boxy distressed charcoal ribbed knit with raw open-loop frayed hem & flared cuffs, finished with a monochrome chrome-fang tiger print.",
  },
  {
    id: "prod_02",
    slug: "bone-waffle-chrome-cross-knit",
    sku: "02 // BONE CROSS WAFFLE",
    title: "BONE CROSS WAFFLE",
    subtitle: "340 GSM WAFFLE • AIRBRUSH CROSS",
    category: "KNITS",
    color: "Bone",
    wardrobeCategory: "SKULL_SIGIL",
    fitTag: "UNISEX OVERSIZED",
    genderTags: ["MEN", "UNISEX"],
    gsm: 340,
    fabric: "100% Cotton Thermal Waffle",
    stickerFinish: "MATTE DTF",
    sigilId: "chrome-sigil",
    imageUrl: "/images/products/men-bone-cross-knit.jpg",
    gallery: [
      "/images/products/men-bone-cross-knit.jpg",
      "/images/posters/poster-5-wardrobe-guy.jpg",
    ],
    offerTags: ["BOGO", "60OFF", "THREAD10"],
    rating: 4.8,
    reviewCount: 96,
    topReview: "Waffle texture and metallic cross look insane in person.",
    pricePaise: 139900,
    mrpPaise: 169900,
    badge: "SAVE 18%",
    garmentTone: "washed",
    measurements: {
      S: { size: "S", chestInches: 43, lengthInches: 27, shoulderInches: 21.5, inStock: true },
      M: { size: "M", chestInches: 45, lengthInches: 28, shoulderInches: 22.5, inStock: true },
      L: { size: "L", chestInches: 47, lengthInches: 29, shoulderInches: 23.5, inStock: true },
      XL: { size: "XL", chestInches: 49, lengthInches: 30, shoulderInches: 24.5, inStock: true },
    },
    description:
      "Cream waffle-knit long-sleeve featuring raw distressed cuffs & hem, cursive gothic script, and metallic Fleur-de-Lis cross chest & sleeve graphics.",
  },
  {
    id: "prod_03",
    slug: "feverstar-skull-helmet-knit",
    sku: "03 // SKULL HELMET KNIT",
    title: "SKULL HELMET KNIT",
    subtitle: "360 GSM RIBBED • RED SCRIPT",
    category: "KNITS",
    color: "Black",
    wardrobeCategory: "SKULL_SIGIL",
    fitTag: "BOXY DROP-SHOULDER",
    genderTags: ["MEN", "UNISEX"],
    gsm: 360,
    fabric: "Heavyweight Ribbed Cotton",
    stickerFinish: "MATTE DTF",
    sigilId: "void-spire",
    imageUrl: "/images/products/men-skull-knit.jpg",
    gallery: [
      "/images/products/men-skull-knit.jpg",
      "/images/posters/poster-6-male-skull-campaign.jpg",
      "/images/posters/poster-11-combined-pink-mystery.jpg",
    ],
    offerTags: ["BOGO", "THREAD10", "PREPAID5"],
    rating: 4.9,
    reviewCount: 118,
    topReview: "Skull print + sleeve script is crazy sharp.",
    pricePaise: 149900,
    mrpPaise: 179900,
    badge: "DROP 01",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 42, lengthInches: 26.5, shoulderInches: 21, inStock: true },
      M: { size: "M", chestInches: 44, lengthInches: 27.5, shoulderInches: 22, inStock: true },
      L: { size: "L", chestInches: 46, lengthInches: 28.5, shoulderInches: 23, inStock: true },
      XL: { size: "XL", chestInches: 48, lengthInches: 29.5, shoulderInches: 24, inStock: true },
    },
    description:
      "Pitch-black distressed ribbed knit with shredded hem, helmeted skull front artwork, and crimson cyber-metal sleeve typography.",
  },
  {
    id: "prod_04",
    slug: "crimson-eyes-black-knit",
    sku: "04 // CRIMSON EYES KNIT",
    title: "CRIMSON EYES KNIT",
    subtitle: "380 GSM HEAVY KNIT • MINIMAL",
    category: "HOODIES",
    color: "Black",
    wardrobeCategory: "CYBERSIGIL_HOODIES",
    fitTag: "UNISEX OVERSIZED",
    genderTags: ["MEN"],
    gsm: 380,
    fabric: "100% Heavyweight Knit Cotton",
    stickerFinish: "MATTE DTF",
    sigilId: "cyber-arachnid",
    imageUrl: "/images/products/men-eyes-knit.jpg",
    gallery: ["/images/products/men-eyes-knit.jpg"],
    offerTags: ["60OFF", "THREAD10", "PREPAID5"],
    rating: 4.7,
    reviewCount: 64,
    topReview: "Minimal, heavy, goes with every cargo.",
    pricePaise: 129900,
    mrpPaise: 159900,
    badge: "UNISEX",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 43, lengthInches: 27, shoulderInches: 21.5, inStock: true },
      M: { size: "M", chestInches: 45, lengthInches: 28, shoulderInches: 22.5, inStock: true },
      L: { size: "L", chestInches: 47, lengthInches: 29, shoulderInches: 23.5, inStock: true },
      XL: { size: "XL", chestInches: 49, lengthInches: 30, shoulderInches: 24.5, inStock: true },
    },
    description:
      "Stealth pitch-black distressed knit with raw frayed edges and dual crimson eye chest detail.",
  },
  {
    id: "prod_05",
    slug: "xray-skeleton-mesh-dress",
    sku: "05 // X-RAY MESH DRESS",
    title: "X-RAY SKELETON DRESS",
    subtitle: "SHEER MESH • RIBBED PRINT",
    category: "DRESSES",
    color: "Black",
    wardrobeCategory: "MINI_DRESSES",
    fitTag: "BODYCON MINI",
    genderTags: ["WOMEN"],
    gsm: 220,
    fabric: "Stretch Sheer Mesh + Lining",
    stickerFinish: "MATTE DTF",
    sigilId: "thorn-wings",
    imageUrl: "/images/products/women-skeleton-dress.jpg",
    gallery: [
      "/images/products/women-skeleton-dress.jpg",
      "/images/posters/poster-7-pink-skeleton-dress.jpg",
      "/images/posters/wardrobe-cutout-woman-skeleton.jpg",
      "/images/posters/poster-10-combined-dark-mystery.jpg",
    ],
    offerTags: ["60OFF", "THREAD10", "PREPAID5"],
    rating: 5.0,
    reviewCount: 184,
    topReview: "Best fit ever, looks unreal under a leather jacket.",
    pricePaise: 119900,
    mrpPaise: 149900,
    badge: "MOST WANTED",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 32, lengthInches: 31, shoulderInches: 14, inStock: true },
      M: { size: "M", chestInches: 34, lengthInches: 32, shoulderInches: 14.5, inStock: true },
      L: { size: "L", chestInches: 36, lengthInches: 33, shoulderInches: 15, inStock: true },
      XL: { size: "XL", chestInches: 38, lengthInches: 34, shoulderInches: 15.5, inStock: true },
    },
    description:
      "Spaghetti-strap sheer mesh mini dress with full-front white X-ray ribcage & pelvis print. Style under an oversized leather moto jacket.",
  },
  {
    id: "prod_06",
    slug: "studded-skull-vneck-tee",
    sku: "06 // STUDDED SKULL TEE",
    title: "STUDDED SKULL V-NECK",
    subtitle: "240 GSM JERSEY • METAL CLASP",
    category: "TEES",
    color: "Black",
    wardrobeCategory: "STUDDED_TEES",
    fitTag: "Y2K FITTED GRUNGE",
    genderTags: ["WOMEN"],
    gsm: 240,
    fabric: "100% Combed Cotton",
    stickerFinish: "MATTE DTF",
    sigilId: "razor-crown",
    imageUrl: "/images/products/women-studded-tee.jpg",
    gallery: [
      "/images/products/women-studded-tee.jpg",
      "/images/posters/poster-8-pink-studded-skull-tee.jpg",
      "/images/posters/poster-2-wardrobe-girl.jpg",
      "/images/posters/poster-11-combined-pink-mystery.jpg",
    ],
    offerTags: ["BOGO", "60OFF", "THREAD10"],
    rating: 4.9,
    reviewCount: 109,
    topReview: "The metal clasp neckline & studs are 10/10.",
    pricePaise: 89900,
    mrpPaise: 119900,
    badge: "SAVE 25%",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 34, lengthInches: 22, shoulderInches: 15, inStock: true },
      M: { size: "M", chestInches: 36, lengthInches: 23, shoulderInches: 15.5, inStock: true },
      L: { size: "L", chestInches: 38, lengthInches: 24, shoulderInches: 16, inStock: true },
      XL: { size: "XL", chestInches: 40, lengthInches: 25, shoulderInches: 16.5, inStock: true },
    },
    description:
      "Distressed Y2K V-neck tee with studded neckline, metal clasp strap, skull & Old English typography, and purple splatter accents.",
  },
  {
    id: "prod_07",
    slug: "swag-star-cropped-baby-tee",
    sku: "07 // SWAG STAR BABY TEE",
    title: "SWAG STAR BABY TEE",
    subtitle: "240 GSM STRETCH • GLITTER STAR",
    category: "TEES",
    color: "White",
    wardrobeCategory: "BABY_TEES",
    fitTag: "CROPPED BABY FIT",
    genderTags: ["WOMEN"],
    gsm: 240,
    fabric: "95% Cotton / 5% Elastane",
    stickerFinish: "CHROME FOIL",
    sigilId: "axe-crest",
    imageUrl: "/images/products/women-swag-tee.jpg",
    gallery: [
      "/images/products/women-swag-tee.jpg",
      "/images/posters/poster-9-crimson-swag-tee.jpg",
    ],
    offerTags: ["BOGO", "60OFF", "PREPAID5"],
    rating: 4.8,
    reviewCount: 87,
    topReview: "Perfect cropped baby fit, super soft stretch.",
    pricePaise: 74900,
    mrpPaise: 99900,
    badge: "SAVE 25%",
    garmentTone: "washed",
    measurements: {
      S: { size: "S", chestInches: 32, lengthInches: 17.5, shoulderInches: 14, inStock: true },
      M: { size: "M", chestInches: 34, lengthInches: 18.5, shoulderInches: 14.5, inStock: true },
      L: { size: "L", chestInches: 36, lengthInches: 19.5, shoulderInches: 15, inStock: true },
      XL: { size: "XL", chestInches: 38, lengthInches: 20.5, shoulderInches: 15.5, inStock: true },
    },
    description:
      "Crisp white cropped baby tee with bold black SW★G lettering and sparkling star centerpiece.",
  },
  {
    id: "prod_08",
    slug: "cybersigil-winter-hoodie-08",
    sku: "08 // CYBERSIGIL HOODIE",
    title: "CYBERSIGIL HOODIE",
    subtitle: "380 GSM FLEECE • MATTE DTF",
    category: "HOODIES",
    color: "Black",
    wardrobeCategory: "CYBERSIGIL_HOODIES",
    fitTag: "UNISEX OVERSIZED",
    genderTags: ["WOMEN"],
    gsm: 380,
    fabric: "100% Cotton Loopback Fleece",
    stickerFinish: "MATTE DTF",
    sigilId: "thorn-wings",
    imageUrl: "/images/posters/poster-1-snow-hero.jpg",
    gallery: [
      "/images/posters/poster-1-snow-hero.jpg",
      "/images/posters/poster-3-campaign-zip.jpg",
    ],
    offerTags: ["60OFF", "THREAD10", "PREPAID5"],
    rating: 5.0,
    reviewCount: 156,
    topReview: "380 GSM fleece keeps you warm & oversized drop looks fire.",
    pricePaise: 159900,
    mrpPaise: 199900,
    badge: "DROP 01",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 44, lengthInches: 27.5, shoulderInches: 22, inStock: true },
      M: { size: "M", chestInches: 46, lengthInches: 28.5, shoulderInches: 23, inStock: true },
      L: { size: "L", chestInches: 48, lengthInches: 29.5, shoulderInches: 24, inStock: true },
      XL: { size: "XL", chestInches: 50, lengthInches: 30.5, shoulderInches: 25, inStock: true },
    },
    description:
      "Winter-ready 380 GSM oversized drop-shoulder hoodie with double-lined hood and Y2K cybersigil print.",
  },
];

export const MOCK_REELS: ShoppableReel[] = [
  {
    id: "reel_01",
    code: "REEL // 01",
    duration: "0:18",
    modelLabel: "MEN FIT // 5'11\" (SIZE L)",
    caption: "Chrome Tiger Knit — Raw Frayed Hem",
    productSlug: "chrome-fang-tiger-distressed-knit",
    posterImage: "/images/posters/poster-4-male-tiger-hero.jpg",
  },
  {
    id: "reel_02",
    code: "REEL // 02",
    duration: "0:24",
    modelLabel: "WOMEN FIT // 5'6\" (SIZE M)",
    caption: "X-Ray Skeleton Mesh Dress + Leather",
    productSlug: "xray-skeleton-mesh-dress",
    posterImage: "/images/posters/poster-7-pink-skeleton-dress.jpg",
  },
  {
    id: "reel_03",
    code: "REEL // 03",
    duration: "0:15",
    modelLabel: "MEN FIT // 6'0\" (SIZE L)",
    caption: "Skull Helmet Knit — Concrete Flash",
    productSlug: "feverstar-skull-helmet-knit",
    posterImage: "/images/posters/poster-6-male-skull-campaign.jpg",
  },
  {
    id: "reel_04",
    code: "REEL // 04",
    duration: "0:21",
    modelLabel: "WOMEN FIT // 5'5\" (SIZE S)",
    caption: "SW★G Star Baby Tee — Night Drop",
    productSlug: "swag-star-cropped-baby-tee",
    posterImage: "/images/posters/poster-9-crimson-swag-tee.jpg",
  },
];

export function getProductBySlug(slug: string): StorefrontProduct | undefined {
  return MOCK_PRODUCTS.find((p) => p.slug === slug);
}
