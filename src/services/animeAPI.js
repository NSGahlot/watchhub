import axios from "axios";
import { ANIME_API_BASE } from "../utils/constants";

const animeClient = axios.create({
  baseURL: ANIME_API_BASE,
  timeout: 15000,
});

export const fetchTrendingAnime = async () => {
  const { data } = await animeClient.get("/top/anime");
  return data?.data || [];
};

export const searchAnime = async (query) => {
  const { data } = await animeClient.get("/anime", { params: { q: query } });
  return data?.data || [];
};

export const fetchAnimeDetails = async (id) => {
  const { data } = await animeClient.get(`/anime/${id}/full`);
  return data?.data || null;
};
