import { saveVisit } from "../application/storage-handler.js";
import { MovieDetails } from "./movie-details.js";

export function createMovieCard(movie) {
    const card = document.createElement('div');
    card.classList.add('movie-card'); // le asigno la clase CSS

    // le inyecto el contenido dinámico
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
        if (mainElement) {
            saveVisit(movie.id);
            mainElement.innerHTML = `<section class="search-result-section" style="display:none;">
                <h3 class="category-title">Resultados de la busqueda <small></small></h3>
                <div id="search-result-carousel" class="movies-carousel"></div>
            </section>`;
            mainElement.appendChild(movieDetails);
        }
    });

    return card;
}