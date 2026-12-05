import type { CategorySlug } from '@/lib/routes';

export const COLOUR_HEX: Record<string, string> = {
  Black: '#1b1b22',
  Gray: '#7a7890',
  Silver: '#c9c9d4',
  White: '#f4f4f8',
  Violet: '#7c5cff',
  Cyan: '#22d3ee',
  Blue: '#3b82f6',
  Gold: '#d9b26f',
  Green: '#2f9e75',
};

export type DeviceView = 'front' | 'angle' | 'back' | 'detail';

function parts(category: CategorySlug, fill: string) {
  switch (category) {
    case 'phones':
      return {
        body: `<rect x="100" y="40" width="100" height="205" rx="20" fill="${fill}"/>`,
        front: `<rect x="108" y="50" width="84" height="185" rx="13" fill="#fff" opacity=".16"/><circle cx="128" cy="68" r="7" fill="#0b0b10" opacity=".45"/>`,
        back: `<rect x="110" y="52" width="46" height="46" rx="12" fill="#0b0b10" opacity=".3"/><circle cx="123" cy="65" r="7" fill="#0b0b10" opacity=".55"/><circle cx="143" cy="65" r="7" fill="#0b0b10" opacity=".55"/><circle cx="133" cy="85" r="7" fill="#0b0b10" opacity=".55"/>`,
      };
    case 'laptops':
      return {
        body: `<rect x="62" y="78" width="176" height="112" rx="10" fill="${fill}"/><path d="M40 196h220l-14 18H54z" fill="${fill}" opacity=".85"/>`,
        front: `<rect x="70" y="86" width="160" height="96" rx="5" fill="#fff" opacity=".16"/>`,
        back: `<circle cx="150" cy="134" r="14" fill="#0b0b10" opacity=".25"/>`,
      };
    case 'consoles':
      return {
        body: `<rect x="92" y="52" width="116" height="196" rx="16" fill="${fill}"/>`,
        front: `<rect x="104" y="64" width="22" height="172" rx="8" fill="#fff" opacity=".18"/><circle cx="170" cy="86" r="6" fill="#22d3ee"/>`,
        back: `<rect x="108" y="200" width="84" height="8" rx="4" fill="#0b0b10" opacity=".35"/><rect x="108" y="216" width="84" height="8" rx="4" fill="#0b0b10" opacity=".35"/>`,
      };
  }
}

/** `view` can also be a boolean for older callers: true = angled, false = front. */
export function deviceImage(
  category: CategorySlug,
  colour: string,
  view: DeviceView | boolean = 'front'
): string {
  const v: DeviceView =
    view === true ? 'angle' : view === false ? 'front' : view;
  const fill = COLOUR_HEX[colour] ?? '#7a7890';
  const p = parts(category, fill);
  const inner = p.body + (v === 'back' ? p.back : p.front);

  let group = inner;
  if (v === 'angle') group = `<g transform="rotate(-14 150 150)">${inner}</g>`;
  if (v === 'detail')
    group = `<g transform="translate(150 150) scale(1.7) translate(-150 -130)">${inner}</g>`;

  const shadow =
    v === 'detail'
      ? ''
      : `<ellipse cx="150" cy="262" rx="78" ry="10" fill="#0b0b10" opacity=".12"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">${shadow}${group}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
