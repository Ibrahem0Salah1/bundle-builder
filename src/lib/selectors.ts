import { catalog } from "../data";
import { lineKey, parseKey } from "./utils";
import type { Category, Product, Step, Variant } from "../types";

// ---------- lookups ----------

const productMap = new Map(
  catalog.products.map((p, index) => [p.id, { product: p, index }]),
);
const categoryOrder = new Map(
  catalog.categories.map((c, index) => [c.id, index]),
);

export const getProduct = (id: string): Product | undefined =>
  productMap.get(id)?.product;

// ---------- cards ----------

// Which color chip is active on a card? (the first one until the shopper picks)
export function getActiveVariantId(
  product: Product,
  activeVariant: Record<string, string>,
): string | undefined {
  if (!product.variants?.length) return undefined;
  return activeVariant[product.id] ?? product.variants[0].id;
}

// The number shown in a card's stepper = the active variant's count
export function getQty(
  quantities: Record<string, number>,
  productId: string,
  variantId?: string,
): number {
  return quantities[lineKey(productId, variantId)] ?? 0;
}

// Total count of a product across ALL its colors (used to highlight a selected card)
export function getProductQty(
  quantities: Record<string, number>,
  productId: string,
): number {
  let total = 0;
  for (const [key, qty] of Object.entries(quantities)) {
    if (parseKey(key).productId === productId) total += qty;
  }
  return total;
}

// "N selected" = how many DIFFERENT products in this step have a count above 0
export function getStepCount(
  step: Step,
  quantities: Record<string, number>,
): number {
  const chosen = new Set<string>();
  for (const [key, qty] of Object.entries(quantities)) {
    if (qty > 0) chosen.add(parseKey(key).productId);
  }
  return step.productIds.filter((id) => chosen.has(id)).length;
}

// ---------- review panel ----------

export interface ReviewLine {
  key: string;
  product: Product;
  variant?: Variant;
  variantLabel?: string; // only set when the same product has 2+ lines
  qty: number;
  total: number; // price x qty
  compareTotal: number; // (compare price, or price) x qty
}

export function getReviewLines(
  quantities: Record<string, number>,
): ReviewLine[] {
  const entries = Object.entries(quantities).filter(([, qty]) => qty > 0);

  // how many lines does each product have? (to know when to show the color)
  const linesPerProduct = new Map<string, number>();
  for (const [key] of entries) {
    const { productId } = parseKey(key);
    linesPerProduct.set(productId, (linesPerProduct.get(productId) ?? 0) + 1);
  }

  const lines: ReviewLine[] = [];
  for (const [key, qty] of entries) {
    const { productId, variantId } = parseKey(key);
    const product = getProduct(productId);
    if (!product) continue; // ignore unknown products

    const variant = product.variants?.find((v) => v.id === variantId);
    lines.push({
      key,
      product,
      variant,
      variantLabel:
        (linesPerProduct.get(productId) ?? 0) > 1 ? variant?.label : undefined,
      qty,
      total: product.price * qty,
      compareTotal: (product.comparePrice ?? product.price) * qty,
    });
  }

  // stable order: category -> product order in the catalog -> color order
  const variantIndex = (l: ReviewLine) =>
    l.product.variants?.findIndex((v) => v.id === l.variant?.id) ?? 0;

  return lines.sort(
    (a, b) =>
      (categoryOrder.get(a.product.category) ?? 0) -
        (categoryOrder.get(b.product.category) ?? 0) ||
      (productMap.get(a.product.id)?.index ?? 0) -
        (productMap.get(b.product.id)?.index ?? 0) ||
      variantIndex(a) - variantIndex(b),
  );
}

export interface ReviewGroup {
  category: Category;
  lines: ReviewLine[];
}

// Lines grouped under their subheading (Cameras, Sensors, Accessories, Plan)
export function getReviewGroups(lines: ReviewLine[]): ReviewGroup[] {
  return catalog.categories
    .map((category) => ({
      category,
      lines: lines.filter((l) => l.product.category === category.id),
    }))
    .filter((group) => group.lines.length > 0);
}

export function getTotals(lines: ReviewLine[]) {
  const { shipping } = catalog.summary;
  const linesTotal = lines.reduce((sum, l) => sum + l.total, 0);
  const linesCompare = lines.reduce((sum, l) => sum + l.compareTotal, 0);

  return {
    total: linesTotal + shipping.price,
    compareTotal: linesCompare + shipping.price, // shipping is free, so it adds nothing
    savings: linesCompare - linesTotal,
  };
}
