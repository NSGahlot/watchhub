import { NavLink } from "react-router-dom";
import {
  FaFilm,
  FaHome,
  FaListUl,
  FaSearch,
  FaChartLine,
} from "react-icons/fa";

const navItems = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/anime", label: "Anime", icon: FaFilm },
  { to: "/movies", label: "Movies", icon: FaFilm },
  { to: "/watchlist", label: "Watchlist", icon: FaListUl },
  { to: "/dashboard", label: "Dashboard", icon: FaChartLine },
  { to: "/search", label: "Search", icon: FaSearch },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-hub-bg/80 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-hub-primary text-white">
            WH
          </div>
          <div>
            <p className="text-sm font-semibold text-white">WatchHub</p>
            <p className="text-xs text-white/60">Track anime & movies</p>
          </div>
        </div>
        <nav className="hidden gap-2 md:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                  isActive
                    ? "bg-hub-primary text-white"
                    : "text-white/70 hover:text-white"
                }`
              }
            >
              <Icon className="text-xs" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="md:hidden text-xs text-white/70">Menu in progress</div>
      </div>
    </header>
  );
};

export default Navbar;
