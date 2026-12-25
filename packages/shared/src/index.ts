// Shared public response shapes. Backend owns the contract; changes require both reviews.
export type ApiSuccess<T> = { data: T };
export type ApiError = {
  error: { code: string; message: string; details?: Record<string, unknown>; requestId?: string };
};
export type Paginated<T> = { items: T[]; nextCursor: string | null };
export type Money = { amountPaise: number; currency: "INR" };
export type HealthData = { service: "threadaxe-api"; status: "ok"; apiVersion: "v1" };
