import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTrendingAnime } from "../features/anime/animeSlice";
import { getTrendingMovies } from "../features/movies/moviesSlice";
import AnimeList from "../components/anime/AnimeList";
import MovieList from "../components/movies/MovieList";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const Home = () => {
  const dispatch = useDispatch();
  const {
    trending: animeTrending,
    status: animeStatus,
    error: animeError,
  } = useSelector((state) => state.anime);
  const {
    trending: movieTrending,
    status: movieStatus,
    error: movieError,
  } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getTrendingAnime());
    dispatch(getTrendingMovies());
  }, [dispatch]);

  return (
    <div className="space-y-10">
      <section className="card-panel">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Trending Anime
        </h2>
        {animeStatus === "loading" && <Loading />}
        {animeError && <ErrorMessage message={animeError} />}
        <AnimeList items={animeTrending.slice(0, 8)} />
      </section>
      <section className="card-panel">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Trending Movies
        </h2>
        {movieStatus === "loading" && <Loading />}
        {movieError && <ErrorMessage message={movieError} />}
        <MovieList items={movieTrending.slice(0, 8)} />
      </section>
    </div>
  );
};

export default Home;
