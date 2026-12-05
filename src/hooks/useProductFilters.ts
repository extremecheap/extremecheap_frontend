import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { SORT_OPTIONS } from '@/lib/productSort';
import type { CategorySlug } from '@/lib/routes';
import type { ProductQuery, ProductSort } from '@/types/api';

export const ATTRIBUTE_KEYS = [
  'storage',
  'ram',
  'screen',
  'edition',
  'colour',
] as const;
export type ViewMode = 'grid' | 'list';

const PAGE_SIZE = 12;
const FILTER_KEYS = [
  'brand',
  'max',
  'sale',
  'stock',
  'rating',
  ...ATTRIBUTE_KEYS,
];

const readList = (sp: URLSearchParams, key: string) =>
  sp.get(key)?.split(',').filter(Boolean) ?? [];

function toggleValue(next: URLSearchParams, key: string, value: string) {
  const current = readList(next, key);
  const updated = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
  if (updated.length) next.set(key, updated.join(','));
  else next.delete(key);
}

function setOrDelete(
  next: URLSearchParams,
  key: string,
  value: string | undefined
) {
  if (value === undefined) next.delete(key);
  else next.set(key, value);
}

interface Options {
  category?: CategorySlug;
  /** Set on a brand page: the brand is fixed and not user-selectable. */
  fixedBrand?: string;
}

export function useProductFilters({ category, fixedBrand }: Options) {
  const [sp, setSp] = useSearchParams();

  // What the user picked, read from the URL.
  const selected = useMemo(() => {
    const attrs: Record<string, string[]> = {};
    for (const key of ATTRIBUTE_KEYS) {
      const values = readList(sp, key);
      if (values.length) attrs[key] = values;
    }
    const max = Number(sp.get('max'));
    const rating = Number(sp.get('rating'));
    return {
      brands: fixedBrand ? [fixedBrand] : readList(sp, 'brand'),
      attrs,
      maxPrice: max > 0 ? max : undefined, // dollars, to keep the URL readable
      onSale: sp.get('sale') === '1',
      inStock: sp.get('stock') === '1',
      rating: rating > 0 ? rating : undefined,
    };
  }, [sp, fixedBrand]);

  const sortParam = sp.get('sort');
  const sort: ProductSort = SORT_OPTIONS.some((o) => o.value === sortParam)
    ? (sortParam as ProductSort)
    : 'relevance';
  const view: ViewMode = sp.get('view') === 'list' ? 'list' : 'grid';

  // The same thing in the shape the API expects (prices in cents).
  const query = useMemo<Omit<ProductQuery, 'page'>>(
    () => ({
      category,
      brand: selected.brands.length ? selected.brands : undefined,
      price_max: selected.maxPrice ? selected.maxPrice * 100 : undefined,
      on_sale: selected.onSale || undefined,
      in_stock: selected.inStock || undefined,
      rating_min: selected.rating,
      attrs: selected.attrs,
      sort,
      page_size: PAGE_SIZE,
    }),
    [category, selected, sort]
  );

  const update = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      setSp(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          return next;
        },
        { replace: true, preventScrollReset: true } // no history spam, no jump to top
      );
    },
    [setSp]
  );

  const actions = useMemo(
    () => ({
      toggleBrand: (slug: string) =>
        update((n) => toggleValue(n, 'brand', slug)),
      toggleAttr: (key: string, value: string) =>
        update((n) => toggleValue(n, key, value)),
      setMaxPrice: (dollars?: number) =>
        update((n) =>
          setOrDelete(n, 'max', dollars ? String(dollars) : undefined)
        ),
      setOnSale: (on: boolean) =>
        update((n) => setOrDelete(n, 'sale', on ? '1' : undefined)),
      setInStock: (on: boolean) =>
        update((n) => setOrDelete(n, 'stock', on ? '1' : undefined)),
      setRating: (rating?: number) =>
        update((n) =>
          setOrDelete(n, 'rating', rating ? String(rating) : undefined)
        ),
      setSort: (value: ProductSort) =>
        update((n) =>
          setOrDelete(n, 'sort', value === 'relevance' ? undefined : value)
        ),
      setView: (value: ViewMode) =>
        update((n) =>
          setOrDelete(n, 'view', value === 'list' ? 'list' : undefined)
        ),
      clearAll: () => update((n) => FILTER_KEYS.forEach((k) => n.delete(k))),
    }),
    [update]
  );

  const activeCount =
    (fixedBrand ? 0 : selected.brands.length) +
    Object.values(selected.attrs).reduce(
      (sum, values) => sum + values.length,
      0
    ) +
    (selected.maxPrice ? 1 : 0) +
    (selected.onSale ? 1 : 0) +
    (selected.inStock ? 1 : 0) +
    (selected.rating ? 1 : 0);

  return { query, selected, sort, view, activeCount, actions };
}

export type ProductFilters = ReturnType<typeof useProductFilters>;
