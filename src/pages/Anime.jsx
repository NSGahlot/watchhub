import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTrendingAnime } from "../features/anime/animeSlice";
import AnimeList from "../components/anime/AnimeList";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const Anime = () => {
  const dispatch = useDispatch();
  const { trending, status, error } = useSelector((state) => state.anime);

  useEffect(() => {
    dispatch(getTrendingAnime());
  }, [dispatch]);

  return (
    <section className="card-panel space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-white">Top Anime</h1>
        <p className="text-sm text-white/60">
          Discover trending anime updated from Jikan.
        </p>
      </div>
      {status === "loading" && <Loading />}
      {error && <ErrorMessage message={error} />}
      <AnimeList items={trending} />
    </section>
  );
};

export default Anime;
