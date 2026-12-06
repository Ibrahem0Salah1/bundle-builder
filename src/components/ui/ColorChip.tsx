import { cn } from "../../lib/utils";
import type { Variant } from "../../types";

interface ColorChipProps {
  variant: Variant;
  active: boolean;
  onSelect: () => void;
}

export function ColorChip({ variant, active, onSelect }: ColorChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "flex cursor-pointer items-center gap-1.5 rounded-xs border-[0.5px]  px-2 py-1 text-xs transition-colors",
        active
          ? "border-chip bg-chip-bg"
          : "border-gray-200 bg-white hover:border-gray-400",
      )}
    >
      <img src={variant.swatch} alt="" className="size-4 object-contain" />
      <span>{variant.label}</span>
    </button>
  );
}
