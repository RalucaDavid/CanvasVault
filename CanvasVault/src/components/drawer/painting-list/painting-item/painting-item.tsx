import { Button } from "@mui/material";
import { FaTrash } from "react-icons/fa6";
import { FaExternalLinkAlt } from "react-icons/fa";
import classes from "./painting-item.module.css";
import { useContext } from "react";
import { SavedPaintings } from "../../../../context/saved-paintings/SavedPaintingsContext";

interface PaintingItemProps {
  objectID: string;
  primaryImageSmall: string;
  title: string;
  objectURL: string;
}

const PaintingItem = ({
  objectID,
  primaryImageSmall,
  title,
  objectURL,
}: PaintingItemProps) => {
  const { removePainting } = useContext(SavedPaintings);

  return (
    <div className={classes.wrapper}>
      <img src={primaryImageSmall} alt={title} className={classes.image} />
      <div className={classes.infoWrapper}>
        <p>{title}</p>
        <div className={classes.buttonsWrapper}>
          <Button
            className={classes.button}
            href={objectURL}
            target="_blank"
            rel="noreferrer"
          >
            <FaExternalLinkAlt className={classes.icon} />
          </Button>
          <Button
            className={classes.button}
            onClick={() => {
              removePainting(objectID);
            }}
          >
            <FaTrash className={classes.icon} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaintingItem;
