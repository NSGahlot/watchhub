import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAnimeSearch } from "../features/anime/animeSlice";
import { getMovieSearch } from "../features/movies/moviesSlice";
import AnimeList from "../components/anime/AnimeList";
import MovieList from "../components/movies/MovieList";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const Search = () => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const {
    search: animeResults,
    status: animeStatus,
    error: animeError,
  } = useSelector((state) => state.anime);
  const {
    search: movieResults,
    status: movieStatus,
    error: movieError,
  } = useSelector((state) => state.movies);

  const handleSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    dispatch(getAnimeSearch(query));
    dispatch(getMovieSearch(query));
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearch}
        className="card-panel flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search anime or movies"
          className="flex-1 rounded-xl border border-white/10 bg-hub-bg px-4 py-2 text-sm text-white"
        />
        <button className="btn-primary" type="submit">
          Search
        </button>
      </form>

      <section className="card-panel space-y-4">
        <h2 className="text-lg font-semibold text-white">Anime Results</h2>
        {animeStatus === "loading" && <Loading />}
        {animeError && <ErrorMessage message={animeError} />}
        <AnimeList items={animeResults} />
      </section>

      <section className="card-panel space-y-4">
        <h2 className="text-lg font-semibold text-white">Movie Results</h2>
        {movieStatus === "loading" && <Loading />}
        {movieError && <ErrorMessage message={movieError} />}
        <MovieList items={movieResults} />
      </section>
    </div>
  );
};

export default Search;
