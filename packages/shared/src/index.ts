// Shared public response shapes. Backend owns the contract; changes require both reviews.
export type ApiSuccess<T> = { data: T };
export type ApiError = {
  error: { code: string; message: string; details?: Record<string, unknown>; requestId?: string };
};
export type Paginated<T> = { items: T[]; nextCursor: string | null };
export type Money = { amountPaise: number; currency: "INR" };
export type HealthData = { service: "threadaxe-api"; status: "ok"; apiVersion: "v1" };

// ---- Catalog enums (match Prisma schema) ----
export type GarmentCategory = "TEES" | "HOODIES" | "KNITS" | "DRESSES";
export type GarmentColor = "Black" | "Charcoal" | "Bone" | "White";
export type GarmentTone = "pitch" | "charcoal" | "washed";
export type StickerFinish = "MATTE_DTF" | "CHROME_FOIL";
export type GenderFit = "MENS" | "WOMENS" | "UNISEX";
export type ProductStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type GarmentSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

// ---- Measurement ----
export type SizeMeasurement = {
  chestInches: number;
  lengthInches: number;
  shoulderInches: number;
};
export type Measurements = Record<GarmentSize, SizeMeasurement>;
export type MeasurementDto = {
  id: string;
  productId: string;
  size: string;
  chestInches: number;
  lengthInches: number;
  shoulderInches: number;
  inStock: boolean;
};

// ---- Variant ----
export type VariantDto = {
  id: string;
  productId: string;
  size: string;
  color: string;
  sku: string;
  pricePaise: number | null;
  stock: number;
  inStock: boolean;
};

// ---- Media ----
export type MediaDto = {
  id: string;
  productId: string;
  type: "IMAGE" | "VIDEO";
  url: string;
  alt: string | null;
  sortOrder: number;
  isPrimary: boolean;
};

// ---- Storefront product (matches frontend StorefrontProduct shape) ----
export type StorefrontProduct = {
  id: string;
  slug: string;
  sku: string;
  title: string;
  subtitle: string | null;
  category: GarmentCategory;
  color: GarmentColor;
  wardrobeCategory: string | null;
  fitTag: string | null;
  genderTags: GenderFit[];
  gsm: number | null;
  fabric: string | null;
  stickerFinish: StickerFinish;
  sigilId: string | null;
  imageUrl: string;
  gallery: string[];
  offerTags: string[];
  rating: number | null;
  reviewCount: number;
  topReview: string | null;
  pricePaise: number;
  mrpPaise: number | null;
  badge: string | null;
  garmentTone: GarmentTone;
  measurements: Measurements;
  description: string | null;
};

// ---- Catalog DTOs ----
export type CategoryDto = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};
export type CollectionDto = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

// ---- Admin DTOs ----
export type AdminProductListItem = {
  id: string;
  slug: string;
  sku: string;
  title: string;
  status: ProductStatus;
  pricePaise: number;
  createdAt: string;
};
export type AdminProductDto = {
  id: string;
  slug: string;
  sku: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  category: GarmentCategory;
  color: GarmentColor;
  status: ProductStatus;
  pricePaise: number;
  mrpPaise: number | null;
  variants: VariantDto[];
  media: MediaDto[];
  measurements: MeasurementDto[];
  createdAt: string;
  updatedAt: string;
};
export type CreateProductInput = {
  slug: string;
  sku: string;
  title: string;
  subtitle?: string;
  description?: string;
  category: GarmentCategory;
  color: GarmentColor;
  wardrobeCategory?: string;
  fitTag?: string;
  genderTags: GenderFit[];
  gsm?: number;
  fabric?: string;
  stickerFinish: StickerFinish;
  sigilId?: string;
  imageUrl: string;
  offerTags?: string[];
  rating?: number;
  pricePaise: number;
  mrpPaise?: number;
  badge?: string;
  garmentTone: GarmentTone;
  status?: ProductStatus;
};
export type CatalogQuery = {
  category?: GarmentCategory;
  collection?: string;
  gender?: GenderFit;
  search?: string;
  cursor?: string;
  limit?: number;
};

// ---- CMS ----
export type ShoppableReel = {
  id: string;
  title: string;
  slug: string;
  videoUrl: string;
  coverUrl: string;
  productIds: string[];
  createdAt: string;
};
