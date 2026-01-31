import { useEffect, useState, type ReactNode } from "react";
import type { Painting } from "../../types/painting";
import { SavedPaintings } from "./SavedPaintingsContext";

interface SavedPaintingsProviderProps {
  children: ReactNode;
}

const SavedPaintingsProvider = ({ children }: SavedPaintingsProviderProps) => {
  const [savedPaintings, setSavedPaintings] = useState<Painting[]>(() => {
    const localData = localStorage.getItem("canvas_vault_saved");
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem("canvas_vault_saved", JSON.stringify(savedPaintings));
  }, [savedPaintings]);

  const addPainting = (painting: Painting) => {
    setSavedPaintings((prev) => {
      const isAlreadySaved = prev.some((p) => p.objectID === painting.objectID);
      if (isAlreadySaved) return prev;
      return [...prev, painting];
    });
  };

  const removePainting = (id: string) => {
    setSavedPaintings(
      savedPaintings.filter((painting) => painting.objectID !== id),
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
