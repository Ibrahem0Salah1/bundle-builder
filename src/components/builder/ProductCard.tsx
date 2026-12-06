import { useBuilderStore } from "../../store/useBuilderStore";
import { getActiveVariantId, getProductQty, getQty } from "../../lib/selectors";
import { cn } from "../../lib/utils";
import type { Product } from "../../types";
import { ColorChip } from "../ui/ColorChip";
import { DiscountBadge } from "../ui/DiscountBadge";
import { PriceDisplay } from "../ui/PriceDisplay";
import { QuantityStepper } from "../ui/QuantityStepper";
import { VyseIcon } from "../ui/icons";

export function ProductCard({ product }: { product: Product }) {
  // 1. Read the notebook
  const quantities = useBuilderStore((s) => s.quantities);
  const activeVariant = useBuilderStore((s) => s.activeVariant);
  const setQty = useBuilderStore((s) => s.setQty);
  const selectVariant = useBuilderStore((s) => s.selectVariant);

  // 2. Ask the cashier (selectors)
  const variantId = getActiveVariantId(product, activeVariant); // which chip is active
  const qty = getQty(quantities, product.id, variantId); // stepper number
  const isSelected = getProductQty(quantities, product.id) > 0; // any color in the system?
  const hasStepper = product.showStepper !== false;

  const titleId = `product-${product.id}`;
  const [firstWord, ...otherWords] = product.title.split(" ");
  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "relative grid grid-cols-[96px_1fr] h-full items-center gap-4 rounded-xl border-2 bg-white py-[11px] px-[25px] sm:grid-cols-[120px_1fr]",
        isSelected ? "border-brand" : "border-transparent",
      )}
    >
      {product.badge && (
        <DiscountBadge
          text={product.badge}
          className="absolute left-2.75 top-2.75"
        />
      )}
      {hasStepper ? (
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="mx-auto max-h-28 w-full object-contain"
        />
      ) : (
        <div className="mx-auto  flex h-28 w-full items-center justify-start">
          <VyseIcon width={80} height={96} />
        </div>
      )}

      <div className="flex min-w-0 flex-col items-stretch gap-1">
        <h3 id={titleId} className="text-[16px] font-semibold leading-tight">
          {hasStepper ? (
            <span>{product.title}</span>
          ) : (
            <span className="text-md  font-semibold">
              {firstWord}{" "}
              <span className="text-brand font-bold">
                {otherWords.join(" ")}
              </span>
            </span>
          )}
        </h3>

        {product.description && (
          <p className="text-[12px]  font-medium text-[#1F1F1FBF]">
            {product.description}{" "}
            {product.learnMoreUrl && (
              <a href={product.learnMoreUrl} className="text-brand underline">
                Learn More
              </a>
            )}
          </p>
        )}

        {product.variants && (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={`${product.title} colors`}
          >
            {product.variants.map((v) => (
              <ColorChip
                key={v.id}
                variant={v}
                active={v.id === variantId}
                onSelect={() => selectVariant(product.id, v.id)}
              />
            ))}
          </div>
        )}

        <div className="mt-1 flex items-center justify-between gap-2">
          {hasStepper ? (
            <QuantityStepper
              value={qty}
              onChange={(next) => setQty(product.id, variantId, next)}
              disabled={product.required}
              label={product.title}
            />
          ) : (
            <button
              type="button"
              aria-pressed={qty > 0}
              onClick={() => setQty(product.id, variantId, qty > 0 ? 0 : 1)}
              className={cn(
                "cursor-pointer rounded-lg border border-brand px-4 py-1.5 text-sm font-semibold",
                qty > 0 ? "bg-brand text-white" : "text-brand",
              )}
            >
              {qty > 0 ? "Selected" : "Select"}
            </button>
          )}

          <PriceDisplay
            price={product.price}
            comparePrice={product.comparePrice}
            suffix={product.priceSuffix}
          />
        </div>
      </div>
    </article>
  );
}
