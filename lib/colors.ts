// Les six couleurs possibles d'une boutique. Elles tournent à chaque création.
export const SHOP_COLORS = {
  bleu: "#3d62f0",
  vert: "#1f9d5a",
  violet: "#8a4dff",
  orange: "#e8792b",
  rose: "#e0457b",
  turquoise: "#12a79b",
} as const;

export type ShopColor = keyof typeof SHOP_COLORS;
export const COLOR_NAMES = Object.keys(SHOP_COLORS) as ShopColor[];
export const shopHex = (c: string) => SHOP_COLORS[c as ShopColor] ?? SHOP_COLORS.bleu;
