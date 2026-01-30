import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTrendingMovies } from "../features/movies/moviesSlice";
import MovieList from "../components/movies/MovieList";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const Movies = () => {
  const dispatch = useDispatch();
  const { trending, status, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getTrendingMovies());
  }, [dispatch]);

  return (
    <section className="card-panel space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-white">Top Movies</h1>
        <p className="text-sm text-white/60">
          Discover trending movies updated from TMDB.
        </p>
      </div>
      {status === "loading" && <Loading />}
      {error && <ErrorMessage message={error} />}
      <MovieList items={trending} />
    </section>
  );
};

export default Movies;
