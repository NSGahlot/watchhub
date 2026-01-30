import axios from "axios";
import { MOVIE_API_BASE } from "../utils/constants";

const movieClient = axios.create({
  baseURL: MOVIE_API_BASE,
  timeout: 15000,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: "en-US",
  },
});

export const fetchTrendingMovies = async () => {
  const { data } = await movieClient.get("/trending/movie/week");
  return data?.results || [];
};

export const searchMovies = async (query) => {
  const { data } = await movieClient.get("/search/movie", {
    params: { query },
  });
  return data?.results || [];
};

export const fetchMovieDetails = async (id) => {
  const { data } = await movieClient.get(`/movie/${id}`);
  return data || null;
};
