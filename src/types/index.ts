// src/types/index.ts

export type CategoryId = "cameras" | "sensors" | "accessories" | "plan";

export interface Category {
  id: CategoryId;
  label: string; // shown as the review-panel subheading
}

export interface Variant {
  id: string;
  label: string; // "White", "Black"...
  swatch: string; // small thumbnail inside the chip
}

export interface Product {
  id: string;
  category: CategoryId;
  title: string;
  description?: string; // plan / sensors / accessories have none
  learnMoreUrl?: string;
  image: string;
  badge?: string; // optional: "Save 22%"
  price: number; // cents: the active price
  comparePrice?: number; // cents: the struck-through price
  priceSuffix?: string; // "/mo" for the plan
  variants?: Variant[]; // optional: the doorbell has none
  showStepper?: boolean; // false for the plan (defaults to true)
  required?: boolean; // Sense Hub: locked at 1, stepper disabled
}

export interface Step {
  id: string;
  title: string;
  icon: string;
  nextLabel?: string; // the last step has no Next button
  productIds: string[];
}

export interface Summary {
  title: string;
  subtitle: string;
  shipping: { label: string; comparePrice: number; price: number };
  financing: { prefix: string; monthly: number; suffix: string };
  guarantee: { label: string; image: string };
  savingsMessage: string; // contains {amount}
}

export interface Seed {
  quantities: Record<string, number>;
  activeVariant: Record<string, string>;
  openStep: number | null; // null = every step collapsed
}

export interface Catalog {
  categories: Category[];
  steps: Step[];
  products: Product[];
  summary: Summary;
  seed: Seed;
}

// src/data/index.ts  (so the rest of the app gets proper types)
//
// import raw from "./catalog.json";
// import type { Catalog } from "../types";
// export const catalog = raw as Catalog;
