import { Dictionary } from "../../../dictionaries/en";
import classes from "./painting.module.css";

interface PaintingProps {
  primaryImage: string;
  title: string;
  artistDisplayName: string;
  objectDate: string;
}

const Painting = ({
  primaryImage,
  title,
  artistDisplayName,
  objectDate,
}: PaintingProps) => {
  return (
    <div className={classes.paintingWrapper}>
      <img src={primaryImage} alt={title} className={classes.image} />
      <h2>{title}</h2>
      <p>{artistDisplayName && `${Dictionary.artist}: ${artistDisplayName}`}</p>
      <p>{objectDate && `${Dictionary.date}: ${objectDate}`}</p>
    </div>
  );
};

export default Painting;
