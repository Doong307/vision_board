export const sizes = [
  ["Android khác", 1080, 2400],
  ["Galaxy S24 / S25", 1080, 2340],
  ["Galaxy S24+ / S25+", 1440, 3120],
  ["Galaxy S24 Ultra / S25 Ultra", 1440, 3120],
  ["iPhone 13 / 14", 1170, 2532],
  ["iPhone 16", 1179, 2556],
  ["iPhone 16 Pro", 1206, 2622],
  ["iPhone 17 / 17 Pro", 1206, 2622],
  ["iPhone 15 Pro Max", 1290, 2796],
  ["iPhone 17 Pro Max", 1320, 2868],
] as const;

// Optional overrides for models with extra widgets or larger control areas.
export const deviceInsets: Record<
  string,
  { lock: [number, number]; home: [number, number] }
> = {};
