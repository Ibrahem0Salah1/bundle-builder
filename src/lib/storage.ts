import { catalog } from "../data";
import { parseKey } from "./utils";
import type { Seed } from "../types";

const STORAGE_KEY = "security-system-v1";

// Returns true if it saved, false if the browser refused (private mode, full...)
export function writeSaved(data: Seed): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

// Returns the saved system, or null if there is none / it's unreadable.
export function loadSaved(): Seed | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return sanitize(JSON.parse(raw));
  } catch {
    return null;
  }
}

// Saved data can be stale (catalog changed) or tampered with.
// Keep only what still makes sense.
function sanitize(data: Seed): Seed | null {
  if (!data || typeof data !== "object") return null;

  const quantities: Record<string, number> = {};
  for (const [key, qty] of Object.entries(data.quantities ?? {})) {
    const { productId, variantId } = parseKey(key);
    const product = catalog.products.find((p) => p.id === productId);
    if (!product) continue;

    const variantOk = product.variants
      ? product.variants.some((v) => v.id === variantId)
      : variantId === undefined;

    if (variantOk && Number.isInteger(qty) && (qty as number) > 0) {
      quantities[key] = qty as number;
    }
  }

  const activeVariant: Record<string, string> = {};
  for (const [productId, variantId] of Object.entries(
    data.activeVariant ?? {},
  )) {
    const product = catalog.products.find((p) => p.id === productId);
    if (product?.variants?.some((v) => v.id === variantId)) {
      activeVariant[productId] = variantId as string;
    }
  }

  const step = data.openStep;
  const openStep =
    step === null ||
    (Number.isInteger(step) && step >= 0 && step < catalog.steps.length)
      ? step
      : 0;

  return { quantities, activeVariant, openStep };
}
