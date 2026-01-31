import { useContext } from "react";
import { SavedPaintings } from "../../../context/saved-paintings/SavedPaintingsContext";
import type { Painting } from "../../../types/painting";
import PaintingItem from "./painting-item";
import classes from "./painting-list.module.css";
import { Dictionary } from "../../../dictionaries/en";

const PaintingsList = () => {
  const { savedPaintings } = useContext(SavedPaintings);

  return (
    <div className={classes.wrapper}>
      {savedPaintings.length > 0 ? (
        savedPaintings.map((painting: Painting) => {
          return <PaintingItem key={painting.objectID} {...painting} />;
        })
      ) : (
        <p>{Dictionary.thereAreNoSavedPaintings}</p>
      )}
    </div>
  );
};

export default PaintingsList;
