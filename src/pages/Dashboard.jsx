import { useMemo } from "react";
import { useSelector } from "react-redux";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { WATCH_STATUSES } from "../utils/constants";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b"];

const Dashboard = () => {
  const { items } = useSelector((state) => state.watchlist);

  const stats = useMemo(() => {
    const want = items.filter(
      (item) => item.status === WATCH_STATUSES.WANT,
    ).length;
    const watching = items.filter(
      (item) => item.status === WATCH_STATUSES.WATCHING,
    ).length;
    const completed = items.filter(
      (item) => item.status === WATCH_STATUSES.COMPLETED,
    ).length;

    return [
      { name: "Want", value: want },
      { name: "Watching", value: watching },
      { name: "Completed", value: completed },
    ];
  }, [items]);

  const total = stats.reduce((sum, entry) => sum + entry.value, 0);

  return (
    <div className="space-y-6">
      <section className="card-panel">
        <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-white/60">
          Your personal watch stats overview.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card-panel h-80">
          <h2 className="mb-4 text-sm font-semibold text-white">
            Watchlist Breakdown
          </h2>
          {total === 0 ? (
            <p className="text-sm text-white/60">
              Add titles to see analytics.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                >
                  {stats.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
        <div className="card-panel space-y-3">
          <h2 className="text-sm font-semibold text-white">Progress Summary</h2>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <p>Total titles: {total}</p>
            <p>Want to watch: {stats[0].value}</p>
            <p>Watching: {stats[1].value}</p>
            <p>Completed: {stats[2].value}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
