import { Button } from "@mui/material";
import { HiArchiveBoxXMark } from "react-icons/hi2";
import { Dictionary } from "../../../dictionaries/en";
import { IoHeart } from "react-icons/io5";
import classes from "./action-buttons.module.css";
import { useContext } from "react";
import { SavedPaintings } from "../../../context/saved-paintings/SavedPaintingsContext";
import type { Painting } from "../../../types/painting";

interface ActionButtonsProps {
  painting: Painting;
  onClick: () => void;
}

const ActionButtons = ({ painting, onClick }: ActionButtonsProps) => {
  const { addPainting } = useContext(SavedPaintings);

  return (
    <div className={classes.buttonsWrapper}>
      <Button
        variant="contained"
        startIcon={<HiArchiveBoxXMark />}
        className={classes.discardButton}
        onClick={onClick}
      >
        {Dictionary.discard}
      </Button>
      <Button
        variant="contained"
        startIcon={<IoHeart />}
        className={classes.saveButton}
        onClick={() => {
          addPainting(painting);
          onClick();
        }}
      >
        {Dictionary.save}
      </Button>
    </div>
  );
};

export default ActionButtons;
