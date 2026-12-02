import type { CategorySlug } from '@/lib/routes';

type BrandSeed = [slug: string, name: string, note?: string];

export const BRAND_ORDER: Record<CategorySlug, BrandSeed[]> = {
  phones: [
    ['samsung', 'Samsung'],
    ['apple', 'Apple'],
    ['nokia', 'Nokia'],
    ['tecno', 'Tecno'],
    ['infinix', 'Infinix'],
    ['google', 'Google'],
    ['itel', 'Itel'],
    ['huawei', 'Huawei'],
    ['oppo', 'Oppo'],
    ['blackberry', 'BlackBerry'],
    ['gionee', 'Gionee'],
    ['vivo', 'Vivo'],
    ['htc', 'HTC'],
    ['alcatel', 'Alcatel'],
    ['motorola', 'Motorola'],
    ['honor', 'Honor'],
    ['vodafone', 'Vodafone'],
    ['xiaomi', 'Xiaomi'],
  ],
  laptops: [
    ['hp', 'HP', 'Hewlett-Packard'],
    ['apple', 'Apple'],
    ['lenovo', 'Lenovo'],
    ['dell', 'Dell'],
    ['asus', 'Asus'],
    ['acer', 'Acer'],
  ],
  consoles: [
    ['sony', 'Sony', 'Including PlayStation'],
    ['xbox', 'Xbox'],
    ['nintendo', 'Nintendo'],
  ],
};

const NAMES = new Map<string, string>(
  Object.values(BRAND_ORDER)
    .flat()
    .map(([slug, name]): [string, string] => [slug, name])
);

export function brandName(slug: string) {
  return NAMES.get(slug) ?? slug;
}
