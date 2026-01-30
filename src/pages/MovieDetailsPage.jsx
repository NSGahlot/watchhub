import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToWatchlist } from "../features/watchlist/watchlistSlice";
import {
  clearMovieDetails,
  getMovieDetails,
} from "../features/movies/moviesSlice";
import MovieDetails from "../components/movies/MovieDetails";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const MovieDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { details, status, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovieDetails(id));
    return () => dispatch(clearMovieDetails());
  }, [dispatch, id]);

  const handleAdd = () => {
    if (!details) return;
    dispatch(
      addToWatchlist({
        id: `movie-${details.id}`,
        title: details.title,
        type: "Movie",
      }),
    );
  };

  return (
    <section className="card-panel space-y-4">
      {status === "loading" && <Loading />}
      {error && <ErrorMessage message={error} />}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">Movie Details</h2>
        <button className="btn-primary" onClick={handleAdd}>
          Add to Watchlist
        </button>
      </div>
      <MovieDetails movie={details} />
    </section>
  );
};

export default MovieDetailsPage;
