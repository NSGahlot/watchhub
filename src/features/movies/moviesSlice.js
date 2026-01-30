import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CACHE_TTL_MS } from "../../utils/constants";
import { getCache, isCacheFresh, setCache } from "../../utils/cache";
import {
  fetchMovieDetails,
  fetchTrendingMovies,
  searchMovies,
} from "../../services/movieAPI";

export const getTrendingMovies = createAsyncThunk(
  "movies/getTrending",
  async () => {
    const cacheKey = "movies:trending";
    const cached = getCache(cacheKey);
    if (isCacheFresh(cached, CACHE_TTL_MS)) {
      return cached.data;
    }
    const data = await fetchTrendingMovies();
    setCache(cacheKey, data);
    return data;
  },
);

export const getMovieSearch = createAsyncThunk(
  "movies/search",
  async (query) => {
    const cacheKey = `movies:search:${query}`;
    const cached = getCache(cacheKey);
    if (isCacheFresh(cached, CACHE_TTL_MS)) {
      return cached.data;
    }
    const data = await searchMovies(query);
    setCache(cacheKey, data);
    return data;
  },
);

export const getMovieDetails = createAsyncThunk(
  "movies/details",
  async (id) => {
    const cacheKey = `movies:details:${id}`;
    const cached = getCache(cacheKey);
    if (isCacheFresh(cached, CACHE_TTL_MS)) {
      return cached.data;
    }
    const data = await fetchMovieDetails(id);
    setCache(cacheKey, data);
    return data;
  },
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    trending: [],
    search: [],
    details: null,
    status: "idle",
    error: null,
  },
  reducers: {
    clearMovieDetails: (state) => {
      state.details = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTrendingMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getTrendingMovies.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.trending = action.payload;
      })
      .addCase(getTrendingMovies.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(getMovieSearch.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getMovieSearch.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.search = action.payload;
      })
      .addCase(getMovieSearch.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(getMovieDetails.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getMovieDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.details = action.payload;
      })
      .addCase(getMovieDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { clearMovieDetails } = moviesSlice.actions;
export default moviesSlice.reducer;
