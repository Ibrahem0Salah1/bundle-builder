import { catalog } from "../../data";
import { getProduct, getStepCount } from "../../lib/selectors";
import { useBuilderStore } from "../../store/useBuilderStore";
import { AccordionStep } from "./AccordionStep";
import { ProductCard } from "./ProductCard";

export function BuilderAccordion() {
  const openStep = useBuilderStore((s) => s.openStep);
  const setOpenStep = useBuilderStore((s) => s.setOpenStep);
  const quantities = useBuilderStore((s) => s.quantities);

  return (
    <div>
      {catalog.steps.map((step, index) => {
        const isOpen = openStep === index;

        return (
          <AccordionStep
            key={step.id}
            step={step}
            index={index}
            total={catalog.steps.length}
            count={getStepCount(step, quantities)}
            isOpen={isOpen}
            onToggle={() => setOpenStep(isOpen ? null : index)} // click an open step to close it
            onNext={() => setOpenStep(index + 1)}
          >
            {step.productIds.map((id) => {
              const product = getProduct(id);
              if (!product) return null;
              return (
                <div key={id} className="w-full   md:w-[calc(50%_-_0.5rem)]  ">
                  {/* md:w-[calc(50%_-_0.5rem)] */}
                  <ProductCard product={product} />
                </div>
              );
            })}
          </AccordionStep>
        );
      })}
    </div>
  );
}
