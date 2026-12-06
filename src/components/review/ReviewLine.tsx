import { useBuilderStore } from "../../store/useBuilderStore";
import type { ReviewLine as ReviewLineData } from "../../lib/selectors";
import { PriceDisplay } from "../ui/PriceDisplay";
import { QuantityStepper } from "../ui/QuantityStepper";
import { VyseIcon } from "../ui/icons";

export function ReviewLine({ line }: { line: ReviewLineData }) {
  const setQty = useBuilderStore((s) => s.setQty);
  const { product, variant, variantLabel, qty } = line;
  const hasStepper = product.showStepper !== false;

  // Plan row: "Cam Unlimited" is two-tone in the design (first word dark, rest purple)
  const [firstWord, ...otherWords] = product.title.split(" ");
  const image = variant?.swatch ?? product.image;
  return (
    <li className="flex items-center justify-between gap-2 py-2">
      <div className="flex items-center gap-3 min-w-0">
        {hasStepper ? (
          <img
            src={image}
            alt=""
            className="size-10 shrink-0 rounded-md bg-white object-contain p-1"
          />
        ) : (
          <VyseIcon width={20} height={24} />
        )}

        <div className="min-w-0 font-medium text-ink text-[12px] lg:text-[14px]">
          {hasStepper ? (
            <span>{product.title}</span>
          ) : (
            <span className="text-[12px] lg:text-base font-bold">
              {firstWord}{" "}
              <span className="text-brand">{otherWords.join(" ")}</span>
            </span>
          )}
          {variantLabel && (
            <span className="block text-xs text-muted">{variantLabel}</span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-0 shrink-0">
        {hasStepper && (
          <QuantityStepper
            value={qty}
            onChange={(next) => setQty(product.id, variant?.id, next)}
            disabled={product.required}
            label={product.title}
            tone="review"
          />
        )}

        <PriceDisplay
          price={line.total}
          comparePrice={line.compareTotal}
          suffix={product.priceSuffix}
          tone="review"
          className="min-w-16"
        />
      </div>
    </li>
  );
}
