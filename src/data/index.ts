import raw from "./catalog.json";
import type { Catalog } from "../types";

// The JSON is plain data; this gives the rest of the app proper types.
export const catalog = raw as Catalog;
