import { createContext } from "react";
import type { SavedPaintingsContextType } from "../../types/saved-paintings-context";

export const SavedPaintings = createContext<SavedPaintingsContextType>({
  savedPaintings: [],
  addPainting: () => {},
  removePainting: () => {},
});
