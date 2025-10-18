import { Button, Drawer as MuiDrawer } from "@mui/material";
import { FiArchive } from "react-icons/fi";
import { useState } from "react";
import { Dictionary } from "../../dictionaries/en";
import classes from "./drawer.module.css";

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
        <p className={classes.title}>{Dictionary.savedPaintings}</p>
      </MuiDrawer>
    </>
  );
};

export default Drawer;
