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

export interface ImageRef {
  url: string;
  alt: string;
  blurhash: string | null;
}

export interface Discount {
  percent: number;
  label: string;
  ends_at: string | null;
}

export interface ProductCard {
  id: string;
  slug: string;
  name: string;
  brand: { slug: string; name: string };
  category_slug: CategorySlug;
  image: ImageRef;
  hover_image: ImageRef | null;
  price: Money;
  compare_at_price: Money | null;
  discount: Discount | null;
  rating: { average: number; count: number };
  badges: string[];
  in_stock: boolean;
  low_stock: boolean;
  default_variant_id: string;
}

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

export interface Facet {
  key: string;
  label: string;
  options: FacetOption[];
}

export type ProductSort =
  'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'discount';

export interface ProductQuery {
  category?: CategorySlug;
  brand?: string[];
  q?: string;
  price_min?: number; // cents
  price_max?: number; // cents
  on_sale?: boolean;
  in_stock?: boolean;
  rating_min?: number;
  attrs?: Record<string, string[]>; // category-specific filters: { storage: ['256GB'] }
  sort?: ProductSort;
  page?: number;
  page_size?: number;
}

export interface ProductListResponse {
  items: ProductCard[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
  facets: Facet[];
  price_range: { min: number; max: number } | null;
}

export interface FacetOption {
  value: string;
  label: string;
  count: number;
  swatch?: string;
}
