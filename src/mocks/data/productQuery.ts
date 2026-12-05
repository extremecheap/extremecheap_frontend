import { isCategorySlug, type CategorySlug } from '@/lib/routes';
import { COLOUR_HEX, deviceImage } from './placeholders';
import type {
  Facet,
  FacetOption,
  ProductCard,
  ProductListResponse,
  ProductQuery,
  ProductSort,
} from '@/types/api';
import { PRODUCTS, type MockProduct } from './products';
import { SUBCATEGORIES } from './subcategories';

/** Which filters each category offers (the backend will store this in a category_attributes table). */
const ATTRIBUTE_DEFS: Record<CategorySlug, { key: string; label: string }[]> = {
  phones: [
    { key: 'storage', label: 'Storage' },
    { key: 'ram', label: 'RAM' },
    { key: 'colour', label: 'Colour' },
  ],
  laptops: [
    { key: 'ram', label: 'RAM' },
    { key: 'storage', label: 'Storage' },
    { key: 'screen', label: 'Screen size' },
    { key: 'colour', label: 'Colour' },
  ],
  consoles: [
    { key: 'edition', label: 'Edition' },
    { key: 'storage', label: 'Storage' },
    { key: 'colour', label: 'Colour' },
  ],
};

const SORTS: ProductSort[] = [
  'relevance',
  'price_asc',
  'price_desc',
  'newest',
  'rating',
  'discount',
];

// ---------- Query string parsing ----------

function toInt(value: string | null) {
  if (value === null || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? Math.trunc(n) : undefined;
}

export function parseProductQuery(sp: URLSearchParams): ProductQuery {
  const attrs: Record<string, string[]> = {};
  for (const [key, value] of sp.entries()) {
    const match = /^attr\[(.+)\]$/.exec(key);
    if (match && value) attrs[match[1]] = value.split(',');
  }

  const category = sp.get('category');
  const sort = sp.get('sort');

  return {
    category: category && isCategorySlug(category) ? category : undefined,
    brand: sp.get('brand')?.split(',').filter(Boolean),
    q: sp.get('q') ?? undefined,
    subcategory: sp.get('subcategory') ?? undefined,
    price_min: toInt(sp.get('price_min')),
    price_max: toInt(sp.get('price_max')),
    on_sale: sp.get('on_sale') === 'true',
    in_stock: sp.get('in_stock') === 'true',
    rating_min: Number(sp.get('rating_min')) || undefined,
    attrs,
    sort: SORTS.includes(sort as ProductSort)
      ? (sort as ProductSort)
      : 'relevance',
    page: Math.max(1, toInt(sp.get('page')) ?? 1),
    page_size: Math.min(48, Math.max(1, toInt(sp.get('page_size')) ?? 12)),
  };
}

// ---------- Filtering ----------

interface Skip {
  brand?: boolean;
  price?: boolean;
  attr?: string;
}

/** `skip` leaves one filter out. Facet counts need this: brand counts ignore the brand filter itself. */
function matches(p: MockProduct, q: ProductQuery, skip: Skip = {}): boolean {
  if (q.category && p.category !== q.category) return false;

  if (q.category && q.subcategory) {
    const def = SUBCATEGORIES[q.category].find((s) => s.slug === q.subcategory);
    if (!def || !def.test(p)) return false;
  }

  const tokens = (q.q ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length) {
    const haystack = `${p.brand.name} ${p.name}`.toLowerCase();
    if (!tokens.every((t) => haystack.includes(t))) return false;
  }

  const brands = q.brand ?? [];
  if (!skip.brand && brands.length && !brands.includes(p.brand.slug))
    return false;

  if (!skip.price) {
    if (q.price_min != null && p.price < q.price_min) return false;
    if (q.price_max != null && p.price > q.price_max) return false;
  }

  if (q.on_sale && !p.compareAt) return false;
  if (q.in_stock && p.stock <= 0) return false;
  if (q.rating_min && p.rating < q.rating_min) return false;

  for (const [key, values] of Object.entries(q.attrs ?? {})) {
    if (skip.attr === key || values.length === 0) continue;
    if (!values.some((v) => p.attrs[key]?.includes(v))) return false;
  }
  return true;
}

// ---------- Sorting ----------

const discountRatio = (p: MockProduct) =>
  p.compareAt ? (p.compareAt - p.price) / p.compareAt : 0;
const popularity = (p: MockProduct) => (p.hot ? 1_000_000 : 0) + p.reviews;

const SORTERS: Record<ProductSort, (a: MockProduct, b: MockProduct) => number> =
  {
    relevance: (a, b) => popularity(b) - popularity(a),
    price_asc: (a, b) => a.price - b.price,
    price_desc: (a, b) => b.price - a.price,
    newest: (a, b) => b.released.localeCompare(a.released),
    rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
    discount: (a, b) => discountRatio(b) - discountRatio(a),
  };

// ---------- Facets ----------

function sizeInGb(value: string) {
  const match = /^([\d.]+)\s*(GB|TB)/i.exec(value);
  if (!match) return null;
  return Number(match[1]) * (match[2].toUpperCase() === 'TB' ? 1024 : 1);
}

function compareValues(a: string, b: string) {
  const x = sizeInGb(a);
  const y = sizeInGb(b);
  return x !== null && y !== null ? x - y : a.localeCompare(b);
}

function buildFacets(q: ProductQuery): Facet[] {
  const brandCounts = new Map<string, FacetOption>();
  for (const p of PRODUCTS.filter((x) => matches(x, q, { brand: true }))) {
    const existing = brandCounts.get(p.brand.slug);
    if (existing) existing.count += 1;
    else
      brandCounts.set(p.brand.slug, {
        value: p.brand.slug,
        label: p.brand.name,
        count: 1,
      });
  }

  const facets: Facet[] = [
    {
      key: 'brand',
      label: 'Brand',
      options: [...brandCounts.values()].sort(
        (a, b) => b.count - a.count || a.label.localeCompare(b.label)
      ),
    },
  ];

  if (q.category) {
    for (const def of ATTRIBUTE_DEFS[q.category]) {
      const counts = new Map<string, number>();
      for (const p of PRODUCTS.filter((x) =>
        matches(x, q, { attr: def.key })
      )) {
        for (const value of p.attrs[def.key] ?? [])
          counts.set(value, (counts.get(value) ?? 0) + 1);
      }
      facets.push({
        key: def.key,
        label: def.label,
        options: [...counts]
          .sort(([a], [b]) => compareValues(a, b))
          .map(([value, count]) => ({
            value,
            label: value,
            count,
            ...(def.key === 'colour' ? { swatch: COLOUR_HEX[value] } : {}),
          })),
      });
    }
  }
  return facets;
}

function priceRange(q: ProductQuery) {
  const prices = PRODUCTS.filter((p) => matches(p, q, { price: true })).map(
    (p) => p.price
  );
  return prices.length
    ? { min: Math.min(...prices), max: Math.max(...prices) }
    : null;
}

// ---------- Output shape ----------

export function toCard(p: MockProduct): ProductCard {
  const seq = Number(p.id.slice(5));
  const first = p.attrs.colour[0];
  const second = p.attrs.colour[1] ?? first;
  const percent = p.compareAt
    ? Math.round(((p.compareAt - p.price) / p.compareAt) * 100)
    : 0;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    category_slug: p.category,
    image: {
      url: deviceImage(p.category, first),
      alt: `${p.brand.name} ${p.name}`,
      blurhash: null,
    },
    hover_image: {
      url: deviceImage(p.category, second, true),
      alt: '',
      blurhash: null,
    },
    price: { amount: p.price, currency: 'USD' },
    compare_at_price: p.compareAt
      ? { amount: p.compareAt, currency: 'USD' }
      : null,
    discount:
      percent > 0
        ? {
            percent,
            label: percent >= 20 ? 'Flash deal' : 'Price drop',
            ends_at: new Date(
              Date.now() + (36 + (seq % 5) * 20) * 3_600_000
            ).toISOString(),
          }
        : null,
    rating: { average: p.rating, count: p.reviews },
    badges: [
      ...(p.hot ? ['hot'] : []),
      ...(p.released >= '2025-01' ? ['new'] : []),
    ],
    in_stock: p.stock > 0,
    low_stock: p.stock > 0 && p.stock <= 3,
    default_variant_id: `var_${p.id}_1`,
  };
}

export function queryProducts(q: ProductQuery): ProductListResponse {
  const page = q.page ?? 1;
  const pageSize = q.page_size ?? 12;
  const sorter = SORTERS[q.sort ?? 'relevance'];

  const results = PRODUCTS.filter((p) => matches(p, q)).sort(sorter);
  const start = (page - 1) * pageSize;

  return {
    items: results.slice(start, start + pageSize).map(toCard),
    page,
    page_size: pageSize,
    total: results.length,
    total_pages: Math.ceil(results.length / pageSize),
    facets: buildFacets(q),
    price_range: priceRange(q),
  };
}
