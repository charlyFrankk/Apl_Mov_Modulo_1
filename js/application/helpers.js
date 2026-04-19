import { createMovieCard } from "../components/movie-card.js";

export const validateInputs = () => {

};

export async function fillCarousel(containerId, movies) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    if (container && movies) {
        movies.forEach(movie => {
            const movieData = {
                id: movie.id,
                title: movie.title,
                year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
                posterUrl: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                rating: `⭐ ${movie.vote_average.toFixed(1)}`
            };
            container.appendChild(createMovieCard(movieData));
        });
    }
}