/** Shapes the admin can drop into an article. Each becomes a small inline SVG image. */
export const shapeColors = [
  { name: "Black", value: "#0e0e0e" },
  { name: "Silver", value: "#8a8d93" },
  { name: "Light", value: "#d9dadd" },
];

const paths: Record<string, { w: number; h: number; body: (c: string) => string }> = {
  Line: { w: 720, h: 8, body: (c) => `<rect width="720" height="4" y="2" rx="2" fill="${c}"/>` },
  "Dotted line": {
    w: 720,
    h: 10,
    body: (c) => Array.from({ length: 36 }, (_, i) => `<circle cx="${10 + i * 20}" cy="5" r="3" fill="${c}"/>`).join(""),
  },
  Circle: { w: 160, h: 160, body: (c) => `<circle cx="80" cy="80" r="78" fill="${c}"/>` },
  Ring: { w: 160, h: 160, body: (c) => `<circle cx="80" cy="80" r="70" fill="none" stroke="${c}" stroke-width="14"/>` },
  Square: { w: 160, h: 160, body: (c) => `<rect width="160" height="160" fill="${c}"/>` },
  "Rounded box": { w: 320, h: 160, body: (c) => `<rect width="320" height="160" rx="28" fill="${c}"/>` },
  Triangle: { w: 180, h: 160, body: (c) => `<path d="M90 4 176 156H4Z" fill="${c}"/>` },
  Diamond: { w: 160, h: 160, body: (c) => `<path d="M80 2 158 80 80 158 2 80Z" fill="${c}"/>` },
  Star: {
    w: 160,
    h: 160,
    body: (c) => `<path d="M80 6l21 47 51 5-38 34 11 50-45-26-45 26 11-50L8 58l51-5Z" fill="${c}"/>`,
  },
  "Arrow right": {
    w: 240,
    h: 80,
    body: (c) => `<path d="M0 30h170V6l70 34-70 34V50H0Z" fill="${c}"/>`,
  },
  "Arrow down": { w: 80, h: 200, body: (c) => `<path d="M30 0h20v130h24L40 200 6 130h24Z" fill="${c}"/>` },
  "Check mark": {
    w: 120,
    h: 120,
    body: (c) => `<circle cx="60" cy="60" r="58" fill="${c}"/><path d="M34 62l17 17 36-38" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
};

export const shapeNames = Object.keys(paths);

export function shapeDataUrl(name: string, color: string) {
  const p = paths[name];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${p.w}" height="${p.h}" viewBox="0 0 ${p.w} ${p.h}">${p.body(color)}</svg>`;
  return `data:image/svg+xml;base64,${typeof window === "undefined" ? Buffer.from(svg).toString("base64") : btoa(svg)}`;
}
