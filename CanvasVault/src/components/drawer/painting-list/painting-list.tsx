import { useContext } from "react";
import { SavedPaintings } from "../../../context/saved-paintings/SavedPaintingsContext";
import type { Painting } from "../../../types/painting";
import PaintingItem from "./painting-item";
import classes from "./painting-list.module.css";

const PaintingsList = () => {
  const { savedPaintings } = useContext(SavedPaintings);

  return (
    <div className={classes.wrapper}>
      {savedPaintings.map((painting: Painting) => {
        return <PaintingItem key={painting.objectID} {...painting} />;
      })}
    </div>
  );
};

export default PaintingsList;
