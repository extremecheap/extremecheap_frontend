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

function shape(category: CategorySlug, fill: string) {
  switch (category) {
    case 'phones':
      return `<rect x="100" y="40" width="100" height="205" rx="20" fill="${fill}"/>
        <rect x="108" y="50" width="84" height="185" rx="13" fill="#fff" opacity=".16"/>
        <circle cx="128" cy="68" r="7" fill="#0b0b10" opacity=".45"/>`;
    case 'laptops':
      return `<rect x="62" y="78" width="176" height="112" rx="10" fill="${fill}"/>
        <rect x="70" y="86" width="160" height="96" rx="5" fill="#fff" opacity=".16"/>
        <path d="M40 196h220l-14 18H54z" fill="${fill}" opacity=".85"/>`;
    case 'consoles':
      return `<rect x="92" y="52" width="116" height="196" rx="16" fill="${fill}"/>
        <rect x="104" y="64" width="22" height="172" rx="8" fill="#fff" opacity=".18"/>
        <circle cx="170" cy="86" r="6" fill="#22d3ee"/>`;
  }
}

export function deviceImage(
  category: CategorySlug,
  colour: string,
  tilt = false
): string {
  const fill = COLOUR_HEX[colour] ?? '#7a7890';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">` +
    `<ellipse cx="150" cy="262" rx="78" ry="10" fill="#0b0b10" opacity=".12"/>` +
    `<g${tilt ? ' transform="rotate(-14 150 150)"' : ''}>${shape(category, fill)}</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
