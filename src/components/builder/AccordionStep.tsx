import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import type { Step } from "../../types";
import { ChevronIcon, StepIcon } from "../ui/icons";

interface AccordionStepProps {
  step: Step;
  index: number;
  total: number;
  count: number; // "N selected"
  isOpen: boolean;
  onToggle: () => void;
  onNext: () => void;
  children: ReactNode; // the product cards
}

export function AccordionStep({
  step,
  index,
  total,
  count,
  isOpen,
  onToggle,
  onNext,
  children,
}: AccordionStepProps) {
  const headerId = `step-${step.id}-header`;
  const panelId = `step-${step.id}-panel`;

  return (
    <section className={cn(isOpen ? "rounded-md bg-panel" : "bg-white")}>
      <p className=" font-medium px-2 md:px-4 pt-1  py-0.5 md:py-3 text-[10px] md:text-xs tracking-[0.2em] text-[#484848]">
        STEP {index + 1} OF {total}
      </p>

      <h2
        className={cn(
          isOpen
            ? "border-t-[0.5px] border-b-0 border-ink"
            : "border-y-[0.5px] border-ink",
        )}
      >
        <button
          type="button"
          id={headerId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full  cursor-pointer items-center justify-between gap-3 px-1 md:px-3 py-4 text-left"
        >
          <span className="flex items-center gap-2 md:gap-3">
            <StepIcon
              name={step.icon}
              className="size-8 shrink-0 text-ink/70"
            />
            <span className="text-[18px] lg:text-[22px] font-semibold leading-none">
              {step.title}
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-1 md:gap-2 text-brand">
            {/* desktop: only the open step shows the count. phone: every step does */}
            {(isOpen || count > 0) && (
              <span
                className={cn("text-sm font-medium", !isOpen && "lg:hidden")}
              >
                {count} selected
              </span>
            )}
            <ChevronIcon open={isOpen} className="size-3.5" />
          </span>
        </button>
      </h2>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className="px-4 pb-6"
        >
          <div className="flex flex-wrap justify-center gap-4">{children}</div>

          {step.nextLabel && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={onNext}
                className="cursor-pointer rounded-[7px] border bg-transparent border-brand  px-6 py-1.25 text-lg font-semibold text-brand hover:bg-brand hover:text-white"
              >
                {step.nextLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
