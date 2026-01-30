import { Link } from "react-router-dom";
import Card from "../common/Card";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const MovieCard = ({ movie }) => {
  const title = movie?.title || "Untitled";
  const image = movie?.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : null;

  return (
    <Link to={`/movies/${movie.id}`}>
      <Card
        title={title}
        subtitle={`Rating ${movie?.vote_average?.toFixed(1) ?? "N/A"}`}
        image={image}
      >
        <p className="line-clamp-2 text-xs text-white/60">{movie?.overview}</p>
      </Card>
    </Link>
  );
};

export default MovieCard;
