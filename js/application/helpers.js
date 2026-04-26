import { createMovieCard } from "../components/movie-card.js";
import { getMovieDetails } from "./movie-service.js";
import { readHistory, getMoviesFav } from "./storage-handler.js";

export const validateInputs = () => {

};

export const fillCarousel = async (containerId, movies) => {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    if (container && movies) {

        movies.forEach(movie => {

            const posterUrl = movie.poster_path === null
                ? '../assets/not_found.jpg'
                : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

            const movieData = {
                id: movie.id,
                title: movie.title,
                year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
                posterUrl: posterUrl,
                rating: `⭐ ${movie.vote_average.toFixed(1)}`
            };
            container.appendChild(createMovieCard(movieData));
        });
    }
}

export const getHistorialMoviesDetails = async () => {
    const historial = readHistory();
    const movies = await Promise.all(
        historial.map(hist => getMovieDetails(hist.id))
    );

    return movies.map((movie, index) => ({
        ...movie,
        ...historial[index]
    }));
};


export const getFavoriteMoviesDetails = async () => {
  const favorites = getMoviesFav();
  const movies = await Promise.all(
    favorites.map(fav => getMovieDetails(fav.id))
  );

  return movies.map((movie, index) => ({
    ...movie,
    ...favorites[index]
  }));
};

export const fillGrid = async (containerId, movies) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.remove('movies-carousel');
    container.classList.add('movies-grid');

    if (movies) {
        movies.forEach(movie => {
            const posterUrl = movie.poster_path === null
                ? '../assets/not_found.jpg'
                : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

            const movieData = {
                id: movie.id,
                title: movie.title,
                year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
                posterUrl: posterUrl,
                rating: `⭐ ${movie.vote_average.toFixed(1)}`
            };
            container.appendChild(createMovieCard(movieData));
        });
    }
};