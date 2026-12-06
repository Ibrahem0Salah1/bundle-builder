import { cn } from "../../lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean; // locks both buttons (the required Sense Hub)
  label?: string; // for screen readers, e.g. "Wyze Cam v4"
  tone?: "card" | "review"; // review = panel button styling
  className?: string;
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max,
  disabled = false,
  label = "item",
  tone = "card",
  className,
}: QuantityStepperProps) {
  const canDecrease = !disabled && value > min;
  const canIncrease = !disabled && (max === undefined || value < max);

  return (
    <div className={cn("inline-flex  items-center gap-2", className)}>
      <StepButton
        label={`Decrease ${label} quantity`}
        enabled={canDecrease}
        tone={tone}
        onClick={() => onChange(value - 1)}
      >
        −
      </StepButton>

      <span
        className="min-w-4 text-center font-medium tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>

      <StepButton
        label={`Increase ${label} quantity`}
        enabled={canIncrease}
        tone={tone}
        onClick={() => onChange(value + 1)}
      >
        +
      </StepButton>
    </div>
  );
}

interface StepButtonProps {
  children: string;
  label: string;
  enabled: boolean;
  tone: "card" | "review";
  onClick: () => void;
}

function StepButton({
  children,
  label,
  enabled,
  tone,
  onClick,
}: StepButtonProps) {
  const isReview = tone === "review";

  const reviewClass = enabled
    ? "cursor-pointer border-0 bg-white font-medium text-[#575757] hover:border-brand hover:text-brand"
    : "cursor-not-allowed border-stepper-border border-2 bg-stepper-required text-[#CED6DE]";

  const cardClass = enabled
    ? "cursor-pointer border-0 bg-[#F0F4F7] font-medium text-[#525963] hover:border-brand hover:text-brand"
    : "cursor-not-allowed border-[#E6EBF0] border-2 bg-white text-[#CED6DE]";

  return (
    <button
      type="button"
      aria-label={label}
      disabled={!enabled}
      onClick={onClick}
      className={cn(
        "flex size-6 items-center justify-center rounded border text-base leading-none transition-colors",
        isReview ? reviewClass : cardClass,
      )}
    >
      {children}
    </button>
  );
}
