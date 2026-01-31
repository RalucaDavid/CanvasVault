import { Button, Drawer as MuiDrawer } from "@mui/material";
import { FiArchive } from "react-icons/fi";
import { useState } from "react";
import { Dictionary } from "../../dictionaries/en";
import classes from "./drawer.module.css";
import PaintingsList from "./painting-list";
import { IoCloseSharp } from "react-icons/io5";

const Drawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        className={classes.button}
        variant="contained"
        startIcon={<FiArchive />}
        onClick={() => {
          setIsOpen(true);
        }}
      >
        {Dictionary.savedPaintings}
      </Button>
      <MuiDrawer
        slotProps={{
          paper: {
            className: classes.drawerPaper,
          },
        }}
        open={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        <div className={classes.titleContainer}>
          <p className={classes.title}>{Dictionary.savedPaintings}</p>
          <Button
            className={classes.buttonClose}
            variant="contained"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            <IoCloseSharp />
          </Button>
        </div>
        <PaintingsList />
      </MuiDrawer>
    </>
  );
};

export default Drawer;
