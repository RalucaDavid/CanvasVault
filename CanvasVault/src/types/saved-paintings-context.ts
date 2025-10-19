import type { Painting } from "./painting";

export interface SavedPaintingsContextType {
  savedPaintings: Painting[];
  addPainting: (painting: Painting) => void;
  removePainting: (id: string) => void;
}
