const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetails = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <img
        src={movie?.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : ""}
        alt={movie?.title}
        className="w-full rounded-2xl object-cover"
      />
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{movie?.title}</h1>
          <p className="text-sm text-white/60">{movie?.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-white/70">
          <span>Rating: {movie?.vote_average?.toFixed(1) ?? "N/A"}</span>
          <span>Runtime: {movie?.runtime ?? "N/A"} min</span>
          <span>Status: {movie?.status ?? "N/A"}</span>
        </div>
        <p className="text-sm leading-relaxed text-white/70">
          {movie?.overview}
        </p>
      </div>
    </div>
  );
};

export default MovieDetails;
