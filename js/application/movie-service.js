import { fetchFromTMDB } from "./api-client.js";

export const getPopularMovies = async (page = 1) => {
  const data = await fetchFromTMDB("/movie/popular", `?language=es-ES&page=${page}`);
  return data ? data.results : [];
};

export const getMovieDetails = async (movieId) => {
  return await fetchFromTMDB(`/movie/${movieId}`);
};

export const getNowPlayingMovies = async (page = 1) => {
  const data = await fetchFromTMDB("/movie/now_playing", `?page=${page}`);
  return data ? data.results : [];
};

export const getSimilarMovies = async (movieId, page = 1) => {
  const data = await fetchFromTMDB(`/movie/${movieId}/similar`, `?page=${page}`);
  return data ? data.results : [];
};

export const getWatchProviders = async (movieId) => {
  const data = await fetchFromTMDB(`/movie/${movieId}/watch/providers`);
  return data ? data.results : {};
};

export const searchMovies = async (query, page = 1) => {
  const data = await fetchFromTMDB("/search/movie", `?query=${encodeURIComponent(query)}&page=${page}`);
  return data ? data.results : [];
};