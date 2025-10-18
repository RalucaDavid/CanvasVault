import useSWR from "swr";
import fetcher from "../../utils/fetcher";
import Painting from "./painting/painting";
import { Button } from "@mui/material";
import { HiArchiveBoxXMark } from "react-icons/hi2";
import { IoHeart } from "react-icons/io5";
import classes from "./painting-screen.module.css";
import { Dictionary } from "../../dictionaries/en";

const MET_API_ROOT = import.meta.env.VITE_MET_API_ROOT;

const OBJECT_ID = 436535;

const ENDPOINT = `${MET_API_ROOT}/objects/${OBJECT_ID}`;

const PaintingScreen = () => {
  const { data, isLoading, error } = useSWR(ENDPOINT, fetcher);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Failed to load</div>;

  return (
    <div className={classes.wrapper}>
      <Painting {...data} />
      <div className={classes.buttonsWrapper}>
        <Button
          variant="contained"
          startIcon={<HiArchiveBoxXMark />}
          className={classes.discardButton}
        >
          {Dictionary.discard}
        </Button>
        <Button
          variant="contained"
          startIcon={<IoHeart />}
          className={classes.saveButton}
        >
          {Dictionary.save}
        </Button>
      </div>
    </div>
  );
};

export default PaintingScreen;
