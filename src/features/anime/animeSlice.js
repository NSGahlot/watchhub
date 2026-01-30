import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CACHE_TTL_MS } from "../../utils/constants";
import { getCache, isCacheFresh, setCache } from "../../utils/cache";
import {
  fetchAnimeDetails,
  fetchTrendingAnime,
  searchAnime,
} from "../../services/animeAPI";

export const getTrendingAnime = createAsyncThunk(
  "anime/getTrending",
  async () => {
    const cacheKey = "anime:trending";
    const cached = getCache(cacheKey);
    if (isCacheFresh(cached, CACHE_TTL_MS)) {
      return cached.data;
    }
    const data = await fetchTrendingAnime();
    setCache(cacheKey, data);
    return data;
  },
);

export const getAnimeSearch = createAsyncThunk(
  "anime/search",
  async (query) => {
    const cacheKey = `anime:search:${query}`;
    const cached = getCache(cacheKey);
    if (isCacheFresh(cached, CACHE_TTL_MS)) {
      return cached.data;
    }
    const data = await searchAnime(query);
    setCache(cacheKey, data);
    return data;
  },
);

export const getAnimeDetails = createAsyncThunk("anime/details", async (id) => {
  const cacheKey = `anime:details:${id}`;
  const cached = getCache(cacheKey);
  if (isCacheFresh(cached, CACHE_TTL_MS)) {
    return cached.data;
  }
  const data = await fetchAnimeDetails(id);
  setCache(cacheKey, data);
  return data;
});

const animeSlice = createSlice({
  name: "anime",
  initialState: {
    trending: [],
    search: [],
    details: null,
    status: "idle",
    error: null,
  },
  reducers: {
    clearAnimeDetails: (state) => {
      state.details = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTrendingAnime.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getTrendingAnime.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.trending = action.payload;
      })
      .addCase(getTrendingAnime.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(getAnimeSearch.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getAnimeSearch.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.search = action.payload;
      })
      .addCase(getAnimeSearch.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(getAnimeDetails.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getAnimeDetails.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.details = action.payload;
      })
      .addCase(getAnimeDetails.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { clearAnimeDetails } = animeSlice.actions;
export default animeSlice.reducer;
