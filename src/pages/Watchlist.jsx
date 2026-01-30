import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import WatchlistTabs from "../components/watchlist/WatchlistTabs";
import WatchlistItem from "../components/watchlist/WatchlistItem";
import { WATCH_STATUSES } from "../utils/constants";

const Watchlist = () => {
  const { items } = useSelector((state) => state.watchlist);
  const [active, setActive] = useState(WATCH_STATUSES.WANT);

  const filtered = useMemo(
    () => items.filter((item) => item.status === active),
    [items, active],
  );

  return (
    <div className="space-y-6">
      <section className="card-panel space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-white">Your Watchlist</h1>
          <p className="text-sm text-white/60">
            Manage your progress across anime and movies.
          </p>
        </div>
        <WatchlistTabs active={active} onChange={setActive} />
      </section>

      <section className="space-y-3">
        {filtered.length === 0 ? (
          <div className="card-panel text-sm text-white/70">
            No titles in this list yet.
          </div>
        ) : (
          filtered.map((item) => <WatchlistItem key={item.id} item={item} />)
        )}
      </section>
    </div>
  );
};

export default Watchlist;
