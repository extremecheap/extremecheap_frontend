import { api } from './client';
import type {
  Brand,
  BrandDetail,
  Category,
  ProductListResponse,
  ProductQuery,
} from '@/types/api';
import type { CategorySlug } from '@/lib/routes';

export const getCategories = (signal?: AbortSignal) =>
  api<Category[]>('/categories', { signal });

export const getCategoryBrands = (slug: CategorySlug, signal?: AbortSignal) =>
  api<Brand[]>(`/categories/${slug}/brands`, { signal });

export const getBrands = (category?: CategorySlug, signal?: AbortSignal) =>
  api<Brand[]>('/brands', { query: { category }, signal });

export const getBrand = (slug: string, signal?: AbortSignal) =>
  api<BrandDetail>(`/brands/${encodeURIComponent(slug)}`, { signal });

export function getProducts(query: ProductQuery, signal?: AbortSignal) {
  const { attrs, ...rest } = query;
  const flat: Record<string, string | number | boolean | string[] | undefined> =
    {
      ...rest,
      on_sale: rest.on_sale || undefined, // only send flags that are on
      in_stock: rest.in_stock || undefined,
    };
  for (const [key, values] of Object.entries(attrs ?? {})) {
    if (values.length) flat[`attr[${key}]`] = values;
  }
  return api<ProductListResponse>('/products', { query: flat, signal });
}
