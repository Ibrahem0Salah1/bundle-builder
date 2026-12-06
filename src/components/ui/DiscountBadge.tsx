import { cn } from "../../lib/utils";

interface DiscountBadgeProps {
  text: string; // "Save 22%"
  className?: string; // the parent decides where to place it
}

export function DiscountBadge({ text, className }: DiscountBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-[10px] rounded-br-xl bg-brand px-1.5 py-0.5 text-xs font-semibold text-white",
        className,
      )}
    >
      {text}
    </span>
  );
}
