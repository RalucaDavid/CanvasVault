import React, { useContext, useState } from "react";
import useSWR from "swr";
import fetcher from "../../utils/fetcher";
import Painting from "./painting/painting";
import ActionButtons from "./action-buttons";
import { fetchRandomPaintingId } from "../../utils/fetchRandomObjectId";
import { CircularProgress } from "@mui/material";
import { SavedPaintings } from "../../context/saved-paintings/SavedPaintingsContext";
import classes from "./painting-screen.module.css";

const MET_API_ROOT = import.meta.env.VITE_MET_API_ROOT;

const PaintingScreen = () => {
  const { savedPaintings } = useContext(SavedPaintings);
  const [currentObjectId, setCurrentObjectId] = useState("436535");
  const [isLoadingRandom, setIsLoadingRandom] = useState(false);

  const endpoint = `${MET_API_ROOT}/objects/${currentObjectId}`;

  const { data, error, isLoading } = useSWR(endpoint, fetcher);

  const loadRandomPainting = async () => {
    setIsLoadingRandom(true);
    try {
      const newId = await fetchRandomPaintingId();
      setCurrentObjectId(newId);
    } catch (e) {
      console.error("Error getting random ID:", e);
    } finally {
      setIsLoadingRandom(false);
    }
  };

  const isFetchingData = isLoading || isLoadingRandom;

  if (isFetchingData)
    return (
      <div className={classes.wrapperLoading}>
        <CircularProgress className={classes.loading} />
      </div>
    );
  if (
    error ||
    !data ||
    data.message === "Not a valid object" ||
    savedPaintings.some((p) => p.objectID === data.objectID)
  ) {
    loadRandomPainting();
  }

  return (
    <div className={classes.wrapper}>
      <Painting {...data} />
      <ActionButtons painting={data} onClick={loadRandomPainting} />
    </div>
  );
};

export default PaintingScreen;
