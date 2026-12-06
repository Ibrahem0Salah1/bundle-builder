import { create } from "zustand";
import { catalog } from "../data";
import { lineKey } from "../lib/utils";
import { getProduct } from "../lib/selectors";
import { loadSaved, writeSaved } from "../lib/storage";
import type { Seed } from "../types";

interface BuilderState extends Seed {
  // change the count of one product + color (0 removes it)
  setQty: (
    productId: string,
    variantId: string | undefined,
    qty: number,
  ) => void;
  // make a color the active one on a card (does NOT touch any count)
  selectVariant: (productId: string, variantId: string) => void;
  // open a step, or pass null to close all
  setOpenStep: (index: number | null) => void;
  // "Save my system for later" -> returns false if the browser refused
  saveSystem: () => boolean;
}

// Start from the saved system if there is one, otherwise from the seed
const initial: Seed = loadSaved() ?? catalog.seed;

export const useBuilderStore = create<BuilderState>((set, get) => ({
  quantities: initial.quantities,
  activeVariant: initial.activeVariant,
  openStep: initial.openStep,

  setQty: (productId, variantId, qty) =>
    set((state) => {
      // required products (the Sense Hub) can't be changed
      if (getProduct(productId)?.required) return state;

      const key = lineKey(productId, variantId);
      const quantities = { ...state.quantities };
      if (qty <= 0) delete quantities[key];
      else quantities[key] = Math.floor(qty);
      return { quantities };
    }),

  selectVariant: (productId, variantId) =>
    set((state) => ({
      activeVariant: { ...state.activeVariant, [productId]: variantId },
    })),

  setOpenStep: (index) => set({ openStep: index }),

  saveSystem: () => {
    const { quantities, activeVariant, openStep } = get();
    return writeSaved({ quantities, activeVariant, openStep });
  },
}));
