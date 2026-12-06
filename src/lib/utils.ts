const DEFAULT_VARIANT = "default";

// "wyze-cam-v4" + "red"  ->  "wyze-cam-v4:red"
// Products without colors use "default" as the variant part.
export const lineKey = (productId: string, variantId?: string) =>
  `${productId}:${variantId ?? DEFAULT_VARIANT}`;

export function parseKey(key: string) {
  const [productId, variantId] = key.split(":");
  return {
    productId,
    variantId: variantId === DEFAULT_VARIANT ? undefined : variantId,
  };
}

// cn("a", false, "b") -> "a b"   (joins Tailwind classes, skipping falsy ones)
export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// 2798 -> "$27.98"   (prices are stored in cents)
export const formatPrice = (cents: number, suffix = "") =>
  `${usd.format(cents / 100)}${suffix}`;
