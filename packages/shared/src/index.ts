// Shared public response shapes. Backend owns the contract; changes require both reviews.

export type ApiSuccess<T> = { data: T };
export type ApiError = {
  error: { code: string; message: string; details?: Record<string, unknown>; requestId?: string };
};
export type Paginated<T> = { items: T[]; nextCursor: string | null };
export type Money = { amountPaise: number; currency: "INR" };
export type HealthData = { service: "threadaxe-api"; status: "ok"; apiVersion: "v1" };

// ---- Catalog (public) ----

export type GarmentSize = "S" | "M" | "L" | "XL";
export type GenderFit = "UNISEX" | "WOMEN" | "MEN";
export type GarmentCategory = "TEES" | "HOODIES" | "KNITS" | "DRESSES";
export type GarmentColor = "Black" | "Charcoal" | "Bone" | "White";
export type StickerFinish = "MATTE DTF" | "CHROME FOIL";
export type GarmentTone = "pitch" | "charcoal" | "washed";

export type SizeMeasurement = {
  size: GarmentSize;
  chestInches: number;
  lengthInches: number;
  shoulderInches: number;
  inStock: boolean;
};

export type CategoryDto = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
};

export type CollectionDto = {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
};

export type MediaDto = {
  id: string;
  type: "IMAGE" | "VIDEO";
  url: string;
  alt?: string | null;
  sortOrder: number;
  isPrimary: boolean;
};

export type VariantDto = {
  id: string;
  size: string;
  color: string;
  sku: string;
  pricePaise?: number | null;
  stock: number;
  inStock: boolean;
};

export type MeasurementDto = {
  id: string;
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
  subtitle?: string | null;
  category: GarmentCategory;
  color: GarmentColor;
  wardrobeCategory?: string | null;
  fitTag: string;
  genderTags: GenderFit[];
  gsm: number;
  fabric: string;
  stickerFinish: StickerFinish;
  sigilId?: string | null;
  imageUrl: string;
  gallery: string[];
  offerTags: string[];
  rating?: number | null;
  reviewCount: number;
  topReview?: string | null;
  pricePaise: number;
  mrpPaise?: number | null;
  badge?: string | null;
  garmentTone: GarmentTone;
  measurements: Record<GarmentSize, SizeMeasurement>;
  description?: string | null;
  media: MediaDto[];
  variants: VariantDto[];
  categoryDto: CategoryDto;
  collection?: CollectionDto | null;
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

// ---- Catalog query params ----

export type CatalogQuery = {
  cursor?: string;
  limit?: number;
  category?: string;
  collection?: string;
  gender?: GenderFit;
  search?: string;
};

// ---- Admin (staff/owner) ----

export type ProductStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type AdminProductDto = StorefrontProduct & {
  status: ProductStatus;
  costPaise?: number | null; // internal cost, not exposed on storefront
};

export type AdminProductListItem = {
  id: string;
  slug: string;
  sku: string;
  title: string;
  status: ProductStatus;
  pricePaise: number;
  stock: number;
  publishedAt?: string | null;
  createdAt: string;
};

export type CreateProductInput = {
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  sku: string;
  categoryId: string;
  collectionId?: string;
  gsm: number;
  fabric: string;
  stickerFinish: StickerFinish;
  fitTag: string;
  genderTags: GenderFit[];
  garmentTone: GarmentTone;
  pricePaise: number;
  mrpPaise?: number;
  status?: ProductStatus;
};
