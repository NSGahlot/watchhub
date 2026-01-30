import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import Anime from "./pages/Anime";
import Movies from "./pages/Movies";
import Watchlist from "./pages/Watchlist";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import AnimeDetailsPage from "./pages/AnimeDetailsPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";

function App() {
  return (
    <div className="min-h-screen bg-hub-bg text-hub-text">
      <Navbar />
      <main className="container-app space-y-8 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/anime/:id" element={<AnimeDetailsPage />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetailsPage />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
