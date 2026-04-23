import { createMovieCard } from "../components/movie-card.js";

export const validateInputs = () => {

};

export async function fillCarousel(containerId, movies) {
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
export async function fillGrid(containerId, movies) {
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
}
/**
 * soluciona el problema de navegación entre detalle y main, asegurando que al volver del detalle se muestre el estado correcto del main, sin recargar la página.   
* Limpia el estado visual del Main: elimina detalles abiertos
 * y asegura que las secciones principales sean visibles.
 */
export function resetMainContext() {
    const mainElement = document.querySelector('main');
    if (!mainElement) return;

    // 1. Eliminamos el detalle si existe
    const openDetail = mainElement.querySelector('.movie-details');
    if (openDetail) {
        openDetail.remove();
    }

    // 2. Volvemos a mostrar todas las secciones originales (Populares, Favoritos, etc.)
    Array.from(mainElement.children).forEach(child => {
    if (child.classList.contains('search-result-section')) {
        // solo la mostramos si tiene resultados cargados
        const hasResults = child.querySelector('.movies-carousel, .movies-grid')?.children.length > 0;
        if (hasResults) child.style.display = 'block';
    } else {
        child.style.display = 'block';
    }
    });
      // restaurar el header completo
    document.querySelector('.search-bar').style.display = 'block';
    document.querySelector('.fast-search-buttons').style.display = 'flex'; // flex porque tiene los botones en fila
    document.querySelector('.header-row-top').style.display = 'grid'; 
const searchCarousel = document.getElementById('search-result-carousel');
if (searchCarousel) {
    const mode = searchCarousel.dataset.mode;
    if (mode === 'grid') {
        searchCarousel.classList.remove('movies-carousel');
        searchCarousel.classList.add('movies-grid');
    } else {
        searchCarousel.classList.remove('movies-grid');
        searchCarousel.classList.add('movies-carousel');
    }
}
}