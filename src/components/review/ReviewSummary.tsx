import { useEffect, useState } from "react";
import { catalog } from "../../data";
import { formatPrice } from "../../lib/utils";
import { useBuilderStore } from "../../store/useBuilderStore";

interface ReviewSummaryProps {
  total: number;
  compareTotal: number;
  savings: number;
  hasItems: boolean;
}

export function ReviewSummary({
  total,
  compareTotal,
  savings,
  hasItems,
}: ReviewSummaryProps) {
  const { financing, guarantee, savingsMessage } = catalog.summary;
  const saveSystem = useBuilderStore((s) => s.saveSystem);

  const [notice, setNotice] = useState<string | null>(null);
  const [checkoutConfirmed, setCheckoutConfirmed] = useState(false);
  useEffect(() => {
    if (!notice && !checkoutConfirmed) return;
    const timer = setTimeout(() => {
      setNotice(null);
      setCheckoutConfirmed(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [notice, checkoutConfirmed]);

  function handleSave() {
    const ok = saveSystem();
    setNotice(
      ok
        ? "Your system is saved. It will be here when you come back."
        : "Couldn’t save in this browser.",
    );
  }

  function handleCheckout() {
    setCheckoutConfirmed(true);
    setNotice("Order confirmed! (Prototype checkout)");
  }

  return (
    <div className="">
      {/* guarantee + financing + total */}
      <div className="mt-0 flex items-center justify-between gap-4">
        <img
          src={guarantee.image}
          alt={guarantee.label}
          className="size-20 lg:size-33 xl:size-20 shrink-0"
        />

        <div className="flex flex-col items-end gap-1">
          {hasItems && (
            <span className="rounded-[3px] font-medium bg-brand px-2 py-1 text-xs text-white">
              {financing.prefix}{" "}
              {formatPrice(financing.monthly, financing.suffix)}
            </span>
          )}
          <div className="flex items-baseline gap-2">
            {compareTotal > total && (
              <span className="text-[18px] font-medium text-[#6F7882] line-through">
                {formatPrice(compareTotal)}
              </span>
            )}
            <span className="text-2xl font-bold text-brand">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      {savings > 0 && (
        <p className="mt-3 text-center text-[12px] font-semibold text-good">
          {savingsMessage.replace("{amount}", formatPrice(savings))}
        </p>
      )}

      <div className=" w-full sm:w-3/4 md:w-full mx-auto">
        <button
          type="button"
          disabled={!hasItems || checkoutConfirmed}
          onClick={handleCheckout}
          className={
            checkoutConfirmed
              ? "mt-1 w-full text-center md:w-full cursor-default rounded-sm bg-[#0aa288] py-[10px] px-[15px] text-lg font-semibold text-white"
              : "mt-1 w-full text-center md:w-full cursor-pointer rounded-sm bg-brand py-[10px] px-[15px] text-lg font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          }
        >
          {checkoutConfirmed ? "✓ Confirmed" : "Checkout"}
        </button>
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="mt-3 block w-full cursor-pointer text-center text-sm font-regularItalic text-[#484848] underline hover:text-ink"
      >
        Save my system for later
      </button>

      <p
        role="status"
        className={
          checkoutConfirmed
            ? "mt-2 min-h-5 text-center text-sm font-semibold text-good"
            : "mt-2 min-h-5 text-center text-sm text-ink/80"
        }
      >
        {notice}
      </p>
    </div>
  );
}
