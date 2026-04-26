import { getPopularMovies, getNowPlayingMovies } from '../application/movie-service.js';
import { fillCarousel, getFavoriteMoviesDetails } from '../application/helpers.js';

export function renderMainStructure() {
    const mainElement = document.querySelector('main');
    if (mainElement) {
        mainElement.innerHTML = `
            <section class="search-result-section" style="display:none;">
                <div class="search-result-header">
                    <h3 class="category-title">Resultados de la busqueda <small></small></h3>
                    <button id="close-search-btn" aria-label="Cerrar resultados">✕</button>
                </div>
                <div id="search-result-carousel" class="movies-carousel"></div>
                <div class="pagination">
                    <button id="prev-page-btn" disabled>← Anterior</button>
                    <span id="page-indicator">Página 1</span>
                    <button id="next-page-btn">Siguiente →</button>
                </div>
            </section>
            <section class="movies-section">
                <h3 class="category-title">Mis Peliculas Favoritas</h3>
                <div id="favorites-carousel" class="movies-carousel"></div>
            </section>
            <section class="movies-section">
                <h3 class="category-title">Tendencias Populares</h3>
                <div id="popular-carousel" class="movies-carousel"></div>
            </section>
            <section class="movies-section">
                <h3 class="category-title">En Cartelera</h3>
                <div id="now-playing-carousel" class="movies-carousel"></div>
            </section>
        `;
    }
}

export const Main = async () => {
    renderMainStructure();

    const [popularMovies, nowPlaying] = await Promise.all([
        getPopularMovies(),
        getNowPlayingMovies()
    ]);

    const favoritesMovies = await getFavoriteMoviesDetails();

    await fillCarousel('favorites-carousel', favoritesMovies);
    await fillCarousel('popular-carousel', popularMovies);
    await fillCarousel('now-playing-carousel', nowPlaying);
};