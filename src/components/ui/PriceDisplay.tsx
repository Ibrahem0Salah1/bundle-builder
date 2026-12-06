import { cn, formatPrice } from "../../lib/utils";

interface PriceDisplayProps {
  price: number; // cents
  comparePrice?: number; // cents (struck through when higher than price)
  suffix?: string; // "/mo"
  tone?: "card" | "review";
  className?: string;
}

export function PriceDisplay({
  price,
  comparePrice,
  suffix = "",
  tone = "card",
  className,
}: PriceDisplayProps) {
  const showCompare = comparePrice !== undefined && comparePrice > price;
  const isCard = tone === "card";

  return (
    <div className={cn("flex flex-col items-end leading-tight", className)}>
      {showCompare && (
        <span
          className={cn(
            "line-through",
            isCard
              ? "text-[14px] md:text-[16px] font-regular text-sale"
              : "text-[14px] font-regular text-[#6F7882]",
          )}
        >
          {formatPrice(comparePrice, suffix)}
        </span>
      )}

      <span
        className={cn(
          isCard
            ? " text-[14px] md:text-[16px] text-price"
            : "text-[14px] font-semibold text-brand",
        )}
      >
        {price === 0 ? "FREE" : formatPrice(price, suffix)}
      </span>
    </div>
  );
}
