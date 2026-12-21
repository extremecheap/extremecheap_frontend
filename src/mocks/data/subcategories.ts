import type { CategorySlug } from '@/lib/routes';
import type { MockProduct } from './products';

interface SubcategoryDef {
  slug: string;
  label: string;
  test: (p: MockProduct) => boolean;
}

// Prices are in cents. In production the backend stores which products belong to which subcategory.
export const SUBCATEGORIES: Record<CategorySlug, SubcategoryDef[]> = {
  phones: [
    { slug: 'flagship', label: 'Flagship', test: (p) => p.price >= 80_000 },
    { slug: 'budget', label: 'Budget', test: (p) => p.price <= 25_000 },
    {
      slug: 'gaming-phones',
      label: 'Gaming phones',
      test: (p) => p.attrs.ram?.includes('16GB') ?? false,
    },
    { slug: '5g', label: '5G', test: (p) => /5g/i.test(p.name) },
    {
      slug: 'camera-phones',
      label: 'Camera phones',
      test: (p) => /ultra|pro xl|x200|pura|find x8/i.test(p.name),
    },
  ],
  laptops: [
    { slug: 'everyday', label: 'Everyday', test: (p) => p.price <= 70_000 },
    {
      slug: 'gaming',
      label: 'Gaming',
      test: (p) => /legion|omen|rog|predator/i.test(p.name),
    },
    {
      slug: 'creators',
      label: 'Creators',
      test: (p) => /macbook pro|xps 15|oled|spectre/i.test(p.name),
    },
    { slug: 'student', label: 'Student', test: (p) => p.price <= 65_000 },
    {
      slug: 'business',
      label: 'Business',
      test: (p) => /thinkpad|xps 13|spectre|macbook air/i.test(p.name),
    },
  ],
  consoles: [
    {
      slug: 'playstation',
      label: 'PlayStation',
      test: (p) => p.brand.slug === 'sony',
    },
    { slug: 'xbox', label: 'Xbox', test: (p) => p.brand.slug === 'xbox' },
    {
      slug: 'nintendo',
      label: 'Nintendo',
      test: (p) => p.brand.slug === 'nintendo',
    },
    {
      slug: 'digital-editions',
      label: 'Digital editions',
      test: (p) => p.attrs.edition?.includes('Digital') ?? false,
    },
  ],
};
