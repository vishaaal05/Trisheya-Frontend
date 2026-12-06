export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export const CATEGORY_LABELS: Record<string, string> = {
  'oversized-tees': 'Oversized Tees',
  'embroidered-shirts': 'Embroidered Shirts',
  'co-ords': 'Co-ord Sets',
  layers: 'Overshirts & Hoodies',
  bottoms: 'Tailored Bottoms',
};
