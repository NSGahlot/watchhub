import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToWatchlist } from "../features/watchlist/watchlistSlice";
import {
  clearAnimeDetails,
  getAnimeDetails,
} from "../features/anime/animeSlice";
import AnimeDetails from "../components/anime/AnimeDetails";
import Loading from "../components/common/Loading";
import ErrorMessage from "../components/common/ErrorMessage";

const AnimeDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { details, status, error } = useSelector((state) => state.anime);

  useEffect(() => {
    dispatch(getAnimeDetails(id));
    return () => dispatch(clearAnimeDetails());
  }, [dispatch, id]);

  const handleAdd = () => {
    if (!details) return;
    dispatch(
      addToWatchlist({
        id: `anime-${details.mal_id}`,
        title: details.title,
        type: "Anime",
      }),
    );
  };

  return (
    <section className="card-panel space-y-4">
      {status === "loading" && <Loading />}
      {error && <ErrorMessage message={error} />}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">Anime Details</h2>
        <button className="btn-primary" onClick={handleAdd}>
          Add to Watchlist
        </button>
      </div>
      <AnimeDetails anime={details} />
    </section>
  );
};

export default AnimeDetailsPage;
