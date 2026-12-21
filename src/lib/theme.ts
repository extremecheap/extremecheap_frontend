import type { HotTheme } from '@/types/api';

const HEX = /^#[0-9a-f]{6}$/i;
const safe = (value: string, fallback: string) =>
  HEX.test(value) ? value : fallback;

/** Theme values come from the backend, so only valid hex colours are used. */
export function themeStyles(t: HotTheme) {
  const stops = t.gradient.filter((c) => HEX.test(c));
  return {
    background: `linear-gradient(120deg, ${(stops.length >= 2 ? stops : ['#0b0b10', '#2a2a36']).join(', ')})`,
    text: safe(t.text_color, '#ffffff'),
    accent: safe(t.accent, '#ffffff'),
    buttonText: safe(t.button_text, '#0b0b10'),
  };
}
