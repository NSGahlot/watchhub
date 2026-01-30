import { Link } from "react-router-dom";
import Card from "../common/Card";

const AnimeCard = ({ anime }) => {
  const title = anime?.title || "Untitled";
  const image = anime?.images?.jpg?.large_image_url;
  return (
    <Link to={`/anime/${anime.mal_id}`}>
      <Card
        title={title}
        subtitle={`Score ${anime?.score ?? "N/A"}`}
        image={image}
      >
        <p className="line-clamp-2 text-xs text-white/60">{anime?.synopsis}</p>
      </Card>
    </Link>
  );
};

export default AnimeCard;
