import { fetchFromTMDB } from "./api-client.js";

export const getPopularMovies = async (page = 1) => {
  const popularMovies = await fetchFromTMDB("/movie/popular", `?language=es-ES&page=${page}`);
  return popularMovies ? popularMovies.results : null;
};

export const getMovieDetails = async (movieId) => {
  const movieDetails = await fetchFromTMDB(`/movie/${movieId}?language=es-ES`);
  return movieDetails ? movieDetails : null;
};

export const getNowPlayingMovies = async (page = 1) => {
  const nowPlayingMovies = await fetchFromTMDB("/movie/now_playing", `?language=es-ES&page=${page}`);
  return nowPlayingMovies ? nowPlayingMovies.results : null;
};

export const getSimilarMovies = async (movieId, page = 1) => {
  const similarMovies = await fetchFromTMDB(`/movie/${movieId}/similar`, `?language=es-ES&page=${page}`);
  return similarMovies ? similarMovies.results : null;
};

export const getCredits = async (movieId, page = 1) => {
  const credits = await fetchFromTMDB(`/movie/${movieId}/credits`);
  return credits ? credits : null;
};

export const getWatchProviders = async (movieId) => {
  const watchProviders = await fetchFromTMDB(`/movie/${movieId}/watch/providers`);
  return watchProviders ? watchProviders.results : null;
};

export const searchMovies = async (query, page = 1) => {
  const movies = await fetchFromTMDB("/search/movie", `?language=es-ES&query=${encodeURIComponent(query)}&page=${page}`);
  return movies ? movies.results : null;
};

export const getGenres = async () => {
  const genresData = await fetchFromTMDB("/genre/movie/list", "?language=es-ES");
  return genresData ? genresData.genres : null;
};

export const searchMoviesByGenre = async (genre, page = 1) => {
  const genres = await getGenres();
  const genreData = genres.find(g => g.name.toLowerCase() === genre.toLowerCase());
  const moviesByGenre = await fetchFromTMDB("/discover/movie", `?with_genres=${genreData.id}&language=es&page=${page}`);
  return moviesByGenre ? moviesByGenre.results : null;
};
export const searchMoviesWithMeta = async (query, page = 1) => {
    const data = await fetchFromTMDB("/search/movie",
        `?language=es-ES&query=${encodeURIComponent(query)}&page=${page}`);
    return data ? { movies: data.results, totalPages: data.total_pages } : { movies: [], totalPages: 1 };
};

export const searchByGenreWithMeta = async (genre, page = 1) => {
    const genres = await getGenres();
    const genreData = genres?.find(g => g.name.toLowerCase() === genre.toLowerCase());
    if (!genreData) return { movies: [], totalPages: 1 };
    const data = await fetchFromTMDB("/discover/movie",
        `?with_genres=${genreData.id}&language=es&page=${page}`);
    return data ? { movies: data.results, totalPages: data.total_pages } : { movies: [], totalPages: 1 };
};