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
        const mainElement = document.querySelector('main');
        if (mainElement) {
            saveVisit(movie.id);

            // guardamos si el resultado era grid o carousel
            const searchCarousel = document.getElementById('search-result-carousel');
            if (searchCarousel) {
                searchCarousel.dataset.mode = searchCarousel.classList.contains('movies-grid') 
                    ? 'grid' 
                    : 'carousel';
            }
            // ocultar búsqueda y filtros del header
            document.querySelector('.search-bar').style.display = 'none';
            document.querySelector('.fast-search-buttons').style.display = 'none';
            document.querySelector('.header-row-top').style.display = 'none'; // 👈 esto

            // 1. Ocultamos las secciones actuales sin borrarlas
            Array.from(mainElement.children).forEach(child => {
                child.style.display = 'none';
            });

            // 2. Cargamos e inyectamos el detalle
            const movieDetails = await MovieDetails(movie);
            mainElement.appendChild(movieDetails);
        }
    });

    return card;
}