import useSWR from "swr";
import fetcher from "../../utils/fetcher";
import Painting from "./painting/painting";
import classes from "./painting-screen.module.css";
import ActionButtons from "./action-buttons";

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
      <ActionButtons painting={data} />
    </div>
  );
};

export default PaintingScreen;
