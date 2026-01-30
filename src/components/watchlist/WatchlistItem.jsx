import { useDispatch } from "react-redux";
import {
  removeFromWatchlist,
  updateProgress,
  updateStatus,
} from "../../features/watchlist/watchlistSlice";
import { WATCH_STATUSES } from "../../utils/constants";

const WatchlistItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="card-panel flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold text-white">{item.title}</p>
        <p className="text-xs text-white/60">{item.type}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs text-white/70">
        <select
          className="rounded-lg border border-white/10 bg-hub-bg px-2 py-1"
          value={item.status}
          onChange={(event) =>
            dispatch(updateStatus({ id: item.id, status: event.target.value }))
          }
        >
          <option value={WATCH_STATUSES.WANT}>Want to Watch</option>
          <option value={WATCH_STATUSES.WATCHING}>Watching</option>
          <option value={WATCH_STATUSES.COMPLETED}>Completed</option>
        </select>
        <input
          type="number"
          min="0"
          className="w-20 rounded-lg border border-white/10 bg-hub-bg px-2 py-1"
          value={item.progress}
          onChange={(event) =>
            dispatch(
              updateProgress({
                id: item.id,
                progress: Number(event.target.value),
              }),
            )
          }
        />
        <button
          className="btn-ghost"
          onClick={() => dispatch(removeFromWatchlist(item.id))}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default WatchlistItem;
