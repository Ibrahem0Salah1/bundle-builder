import { BuilderAccordion } from "./builder/BuilderAccordion";
import { ReviewPanel } from "./review/ReviewPanel";

export function SystemBuilder() {
  return (
    <main className="mx-auto max-w-340 px-4 py-6 lg:px-8 lg:py-12">
      <h1 className="pb-4 pt-2 text-center text-4xl font-bold lg:hidden">
        Let’s get started!
      </h1>

      {/* phone/tablet: one column (builder, then review). desktop: two columns */}
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_390px] xl:items-start">
        <BuilderAccordion />
        <ReviewPanel />
      </div>
    </main>
  );
}
