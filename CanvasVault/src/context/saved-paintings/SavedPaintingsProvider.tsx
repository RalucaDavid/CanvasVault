import { useState, type ReactNode } from "react";
import type { Painting } from "../../types/painting";
import { SavedPaintings } from "./SavedPaintingsContext";

interface SavedPaintingsProviderProps {
  children: ReactNode;
}

const SavedPaintingsProvider = ({ children }: SavedPaintingsProviderProps) => {
  const [savedPaintings, setSavedPaintings] = useState<Painting[]>([]);

  const addPainting = (painting: Painting) => {
    setSavedPaintings([...savedPaintings, painting]);
  };

  const removePainting = (id: string) => {
    setSavedPaintings(
      savedPaintings.filter((painting) => painting.objectID !== id)
    );
  };

  return (
    <SavedPaintings.Provider
      value={{ savedPaintings, addPainting, removePainting }}
    >
      {children}
    </SavedPaintings.Provider>
  );
};

export default SavedPaintingsProvider;
