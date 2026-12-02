import { api } from './client';
import type { Brand, BrandDetail, Category } from '@/types/api';
import type { CategorySlug } from '@/lib/routes';

export const getCategories = (signal?: AbortSignal) =>
  api<Category[]>('/categories', { signal });

export const getCategoryBrands = (slug: CategorySlug, signal?: AbortSignal) =>
  api<Brand[]>(`/categories/${slug}/brands`, { signal });

export const getBrands = (category?: CategorySlug, signal?: AbortSignal) =>
  api<Brand[]>('/brands', { query: { category }, signal });

export const getBrand = (slug: string, signal?: AbortSignal) =>
  api<BrandDetail>(`/brands/${encodeURIComponent(slug)}`, { signal });
