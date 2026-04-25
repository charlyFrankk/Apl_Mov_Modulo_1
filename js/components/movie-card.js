import { saveVisit } from "../application/storage-handler.js";
import { MovieDetails } from "./movie-details.js";

export function createMovieCard(movie) {
    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
        <div class="movie-card__poster">
            <img src="${movie.posterUrl}" alt="${movie.title}" loading="lazy">
            
            <div class="movie-card__overlay">
                <span class="movie-card__rating">${movie.rating}</span>
            </div>
        </div>

        <div class="movie-card__info">
            <p class="movie-card__title">${movie.title}</p>
            <p class="movie-card__year">${movie.year}</p>
        </div>
    `;

    card.addEventListener('click', async () => {
        const movieDetails = await MovieDetails(movie);
        const mainElement = document.querySelector('main');
        const overlay = document.getElementById('movie-modal-overlay');
        const modalContent = document.getElementById('modal-content');
        if (mainElement) {
            saveVisit(movie.id);
            modalContent.innerHTML = '';
            modalContent.appendChild(movieDetails);
            overlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }
    });

    return card;
}