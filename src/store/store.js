import { configureStore } from "@reduxjs/toolkit";
import animeReducer from "../features/anime/animeSlice";
import moviesReducer from "../features/movies/moviesSlice";
import watchlistReducer from "../features/watchlist/watchlistSlice";

export const store = configureStore({
  reducer: {
    anime: animeReducer,
    movies: moviesReducer,
    watchlist: watchlistReducer,
  },
});
