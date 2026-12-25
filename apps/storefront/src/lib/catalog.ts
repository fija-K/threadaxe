import type { CybersigilId } from "./cybersigil-art";

export type GarmentSize = "S" | "M" | "L" | "XL";
export type GenderFit = "UNISEX" | "WOMEN" | "MEN";
export type GarmentCategory = "TEES" | "HOODIES";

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
  fitTag: string;
  genderTags: GenderFit[];
  gsm: number;
  fabric: string;
  stickerFinish: "MATTE DTF" | "CHROME FOIL";
  sigilId: CybersigilId;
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
  modelLabel: "FEMALE FIT // 5'6\" (SIZE M)" | "MALE FIT // 5'11\" (SIZE L)" | "UNISEX // OVERSIZED";
  caption: string;
  productSlug: string;
};

export const STOREFRONT_MOCK_MODE = true;

export const MOCK_PRODUCTS: StorefrontProduct[] = [
  {
    id: "prod_01",
    slug: "cybersigil-boxy-tee-01",
    sku: "01 // SIGIL BOXY TEE",
    title: "CYBERSIGIL TEE - 01",
    subtitle: "260 GSM HEAVY COTTON • MATTE DTF",
    category: "TEES",
    fitTag: "BOXY DROP-SHOULDER",
    genderTags: ["UNISEX", "WOMEN", "MEN"],
    gsm: 260,
    fabric: "100% Combed Heavy Cotton",
    stickerFinish: "MATTE DTF",
    sigilId: "cyber-arachnid",
    pricePaise: 89900,
    mrpPaise: 109900,
    badge: "SAVE 18%",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 42, lengthInches: 27, shoulderInches: 20.5, inStock: true },
      M: { size: "M", chestInches: 44, lengthInches: 28, shoulderInches: 21.5, inStock: true },
      L: { size: "L", chestInches: 46, lengthInches: 29, shoulderInches: 22.5, inStock: true },
      XL: { size: "XL", chestInches: 48, lengthInches: 30, shoulderInches: 23.5, inStock: true },
    },
    description:
      "Boxy unisex cut manufactured in our Jewar unit with 260 GSM combed cotton and high-density matte DTF Y2K cybersigil front & back sticker prints.",
  },
  {
    id: "prod_02",
    slug: "cybersigil-box-hoodie-02",
    sku: "02 // CYBER ARCH HOODIE",
    title: "BOX HOODIE - 02",
    subtitle: "380 GSM FLEECE • OVERSIZED BACK SIGIL",
    category: "HOODIES",
    fitTag: "UNISEX OVERSIZED",
    genderTags: ["UNISEX", "WOMEN", "MEN"],
    gsm: 380,
    fabric: "100% Cotton Loopback Fleece",
    stickerFinish: "MATTE DTF",
    sigilId: "thorn-wings",
    pricePaise: 149900,
    mrpPaise: 179900,
    badge: "SAVE 17%",
    garmentTone: "pitch",
    measurements: {
      S: { size: "S", chestInches: 44, lengthInches: 27.5, shoulderInches: 22, inStock: true },
      M: { size: "M", chestInches: 46, lengthInches: 28.5, shoulderInches: 23, inStock: true },
      L: { size: "L", chestInches: 48, lengthInches: 29.5, shoulderInches: 24, inStock: true },
      XL: { size: "XL", chestInches: 50, lengthInches: 30.5, shoulderInches: 25, inStock: true },
    },
    description:
      "Winter-ready 380 GSM oversized drop-shoulder hoodie with double-lined hood and razor-sharp Thorn Wings Y2K cybersigil back print.",
  },
  {
    id: "prod_03",
    slug: "void-zip-hoodie-03",
    sku: "03 // SIGIL ZIP HOODIE",
    title: "SIGIL ZIP - 03",
    subtitle: "360 GSM WASHED • CHROME DTF",
    category: "HOODIES",
    fitTag: "BOXY CROPPED ZIP",
    genderTags: ["UNISEX", "WOMEN", "MEN"],
    gsm: 360,
    fabric: "Acid-Wash Heavy Fleece",
    stickerFinish: "CHROME FOIL",
    sigilId: "chrome-sigil",
    pricePaise: 169900,
    mrpPaise: 199900,
    badge: "DROP 01",
    garmentTone: "charcoal",
    measurements: {
      S: { size: "S", chestInches: 43, lengthInches: 26, shoulderInches: 21.5, inStock: true },
      M: { size: "M", chestInches: 45, lengthInches: 27, shoulderInches: 22.5, inStock: true },
      L: { size: "L", chestInches: 47, lengthInches: 28, shoulderInches: 23.5, inStock: true },
      XL: { size: "XL", chestInches: 49, lengthInches: 29, shoulderInches: 24.5, inStock: false },
    },
    description:
      "Heavyweight metal-zip hoodie in washed charcoal with liquid-chrome cybersigil chest crest and oversized back sigil.",
  },
  {
    id: "prod_04",
    slug: "thorn-core-heavy-tee-04",
    sku: "04 // HEAVY TEE - 04",
    title: "HEAVY TEE - 04",
    subtitle: "240 GSM JERSEY • VOID SPIRE PRINT",
    category: "TEES",
    fitTag: "DROP-SHOULDER",
    genderTags: ["UNISEX", "WOMEN", "MEN"],
    gsm: 240,
    fabric: "100% Bio-Washed Cotton",
    stickerFinish: "MATTE DTF",
    sigilId: "void-spire",
    pricePaise: 79900,
    mrpPaise: 99900,
    badge: "SAVE 20%",
    garmentTone: "washed",
    measurements: {
      S: { size: "S", chestInches: 42, lengthInches: 27, shoulderInches: 20, inStock: true },
      M: { size: "M", chestInches: 44, lengthInches: 28, shoulderInches: 21, inStock: true },
      L: { size: "L", chestInches: 46, lengthInches: 29, shoulderInches: 22, inStock: true },
      XL: { size: "XL", chestInches: 48, lengthInches: 30, shoulderInches: 23, inStock: true },
    },
    description:
      "Minimalist daily-wear gothic tee with subtle front chest crest and full-span Void Spire cybersigil sticker across the back.",
  },
];

export const MOCK_REELS: ShoppableReel[] = [
  {
    id: "reel_01",
    code: "REEL // 01",
    duration: "0:18",
    modelLabel: "FEMALE FIT // 5'6\" (SIZE M)",
    caption: "Box Hoodie 02 — Oversized Winter Layering",
    productSlug: "cybersigil-box-hoodie-02",
  },
  {
    id: "reel_02",
    code: "REEL // 02",
    duration: "0:24",
    modelLabel: "MALE FIT // 5'11\" (SIZE L)",
    caption: "Cybersigil Tee 01 — 260 GSM Boxy Drop",
    productSlug: "cybersigil-boxy-tee-01",
  },
  {
    id: "reel_03",
    code: "REEL // 03",
    duration: "0:15",
    modelLabel: "UNISEX // OVERSIZED",
    caption: "Sigil Zip 03 — Chrome Foil DTF Reveal",
    productSlug: "void-zip-hoodie-03",
  },
  {
    id: "reel_04",
    code: "REEL // 04",
    duration: "0:21",
    modelLabel: "FEMALE FIT // 5'6\" (SIZE M)",
    caption: "Heavy Tee 04 — Acid Wash + Void Spire",
    productSlug: "thorn-core-heavy-tee-04",
  },
];

export function getProductBySlug(slug: string): StorefrontProduct | undefined {
  return MOCK_PRODUCTS.find((p) => p.slug === slug);
}
