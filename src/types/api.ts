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
  subcategories: Subcategory[];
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
  subcategory?: string;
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

export interface ProductImage extends ImageRef {
  id: string;
  colour: string | null; // null = shown for every colour
  width: number;
  height: number;
}

export interface ProductOptionValue {
  value: string;
  swatch?: string;
}

export interface ProductOption {
  key: string; // 'colour' | 'storage' | 'ram' | 'edition' ...
  label: string;
  values: ProductOptionValue[];
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface ProductVariant {
  id: string;
  sku: string;
  attributes: Record<string, string>;
  price: Money;
  compare_at_price: Money | null;
  stock_status: StockStatus;
  max_per_order: number;
}

export interface SpecGroup {
  group: string;
  items: { key: string; value: string }[];
}

export interface DescriptionSection {
  eyebrow: string;
  title: string;
  body: string;
}

export interface HighlightStat {
  value: string;
  label: string;
  text: string;
}

export interface RatingSummary {
  average: number;
  count: number;
  breakdown: Record<'1' | '2' | '3' | '4' | '5', number>; // counts per star
}

export interface ProductDetail {
  id: string;
  slug: string;
  name: string;
  full_name: string;
  brand: { slug: string; name: string };
  category_slug: CategorySlug;
  short_description: string;
  description_sections: DescriptionSection[];
  highlights: HighlightStat[];
  images: ProductImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  default_variant_id: string;
  specs: SpecGroup[];
  in_the_box: string[];
  rating: RatingSummary;
  discount: Discount | null;
  badges: string[];
  delivery_note: string;
  warranty: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface ReviewListResponse {
  items: Review[];
  page: number;
  page_size: number;
  total: number;
  has_more: boolean;
}

export interface HotTheme {
  gradient: string[]; // 2 or 3 hex colours, for example ['#2a0a4f', '#ff8a3d']
  accent: string; // hex, used for the button and glow
  text_color: string; // hex
  button_text: string; // hex
}

export interface HotSlide {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  image: ImageRef;
  product: ProductCard | null; // null for launch or editorial slides
  highlights: string[];
  cta: { label: string; to: string };
  theme: HotTheme;
}

export interface HomeResponse {
  hot_now: HotSlide[];
  featured: ProductCard[];
  trending_searches: string[];
  promo_banners: Banner[];
  brand_banners: Banner[];
  delivery: DeliveryInfo;
  crypto_info: CryptoInfo;
  bento: BentoTile[];
  why_cheap: WhyCheap;
  reviews: HomeReview[];
}

export interface Subcategory {
  slug: string;
  label: string;
  product_count: number;
}

export interface Banner {
  id: string;
  eyebrow: string | null;
  title: string;
  body: string;
  cta: { label: string; to: string };
  theme: HotTheme;
  image: ImageRef | null;
  icon: 'truck' | null;
  product: ProductCard | null; // set on price comparison banners
  from_price: Money | null; // set on brand banners ("From $329")
}

export interface DeliveryInfo {
  headline: string;
  subtext: string;
}

export interface CryptoInfo {
  headline: string;
  subtext: string;
  points: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  accepted_assets: string[];
}

export interface BentoTile {
  id: string;
  title: string;
  subtitle: string;
  to: string;
  size: 'lg' | 'wide' | 'sm';
  theme: HotTheme;
  image: ImageRef;
}

export interface WhyCheap {
  headline: string;
  subtext: string;
  typical: { label: string; steps: string[] };
  ours: { label: string; steps: string[] };
  benefits: { title: string; text: string }[];
}

export interface HomeReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  product_name: string;
  verified: boolean;
}
