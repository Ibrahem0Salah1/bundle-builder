import { catalog } from "../../data";
import {
  getReviewGroups,
  getReviewLines,
  getTotals,
} from "../../lib/selectors";
import { useBuilderStore } from "../../store/useBuilderStore";
import { PriceDisplay } from "../ui/PriceDisplay";
import { TruckIcon } from "../ui/icons";
import { ReviewLine } from "./ReviewLine";
import { ReviewSummary } from "./ReviewSummary";

export function ReviewPanel() {
  const quantities = useBuilderStore((s) => s.quantities);

  // notebook -> rows -> groups + totals (all recalculated on every change)
  const lines = getReviewLines(quantities);
  const groups = getReviewGroups(lines);
  const totals = getTotals(lines);
  const { summary } = catalog;

  return (
    <aside
      aria-label={summary.title}
      className="-mx-4 bg-panel px-5 lg:px-5 py-6 lg:sticky lg:top-6 lg:mx-0 lg:rounded-[10px] lg:p-5"
    >
      <div className="flex flex-col md:flex-row xl:flex-col gap-6 md:gap-8">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] tracking-[0.2em] font-medium text-[#484848]">
            REVIEW
          </p>
          <h2 className="mt-4 text-[22px] text-ink-2 font-semibold">
            {summary.title}
          </h2>
          <p className="border-b border-stepper-border pb-4 font-medium text-sm text-[#1F1F1FBF]">
            {summary.subtitle}
          </p>

          {groups.length === 0 ? (
            <p className="py-6 text-sm text-muted">
              Your system is empty. Pick a camera to get started.
            </p>
          ) : (
            groups.map(({ category, lines }, idx) => (
              <div
                key={category.id}
                className={`border-b border-stepper-border py-3 ${idx === groups.length - 1 ? "border-b-0" : ""}`}
              >
                <h3 className="text-xs uppercase font-regular tracking-wider text-[#A8B2BD]">
                  {category.label}
                </h3>
                <ul>
                  {lines.map((line) => (
                    <ReviewLine key={line.key} line={line} />
                  ))}
                </ul>
              </div>
            ))
          )}

          <div className="flex items-center justify-between gap-3 border-b-0 border-t border-stepper-border py-3">
            <div className="flex items-center gap-3 min-w-0">
              <TruckIcon />
              <span className="flex-1 text-sm font-medium text-ink">
                {summary.shipping.label}
              </span>
            </div>
            <PriceDisplay
              price={summary.shipping.price}
              comparePrice={summary.shipping.comparePrice}
              tone="review"
            />
          </div>
        </div>

        <div className="shrink-0 md:w-[45%] lg:w-[45%] xl:w-auto">
          <ReviewSummary
            total={totals.total}
            compareTotal={totals.compareTotal}
            savings={totals.savings}
            hasItems={lines.length > 0}
          />
        </div>
      </div>
    </aside>
  );
}
