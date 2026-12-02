import type { CategorySlug } from '@/lib/routes';

/** Prices are integer minor units (cents), never floats. */
export interface Money {
  amount: number;
  currency: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  image: string | null;
  brand_count: number;
  product_count: number;
}

export interface Brand {
  slug: string;
  name: string;
  note: string | null;
  logo_url: string | null;
  product_count: number;
}

export interface BrandCategorySummary {
  slug: CategorySlug;
  name: string;
  product_count: number;
}

export interface BrandDetail extends Brand {
  description: string;
  categories: BrandCategorySummary[];
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown };
}
