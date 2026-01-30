import { createSlice } from "@reduxjs/toolkit";
import { WATCH_STATUSES } from "../../utils/constants";

const STORAGE_KEY = "watchhub-watchlist";

const loadFromStorage = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

const saveToStorage = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const initialState = {
  items: loadFromStorage(),
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push({
          ...action.payload,
          status: WATCH_STATUSES.WANT,
          progress: 0,
        });
        saveToStorage(state.items);
      }
    },
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) {
        item.status = status;
        saveToStorage(state.items);
      }
    },
    updateProgress: (state, action) => {
      const { id, progress } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (item) {
        item.progress = progress;
        saveToStorage(state.items);
      }
    },
    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveToStorage(state.items);
    },
  },
});

export const {
  addToWatchlist,
  updateStatus,
  updateProgress,
  removeFromWatchlist,
} = watchlistSlice.actions;
export default watchlistSlice.reducer;
