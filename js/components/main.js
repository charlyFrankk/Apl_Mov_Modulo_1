import { getPopularMovies, getNowPlayingMovies } from '../application/movie-service.js';
import { fillCarousel, getFavoriteMoviesDetails } from '../application/helpers.js';
import { getMoviesFav, getVisitHistory } from '../application/storage-handler.js';

export function renderMainStructure() {
    const mainElement = document.querySelector('main');
    if (!mainElement) return;
    let noHayFavoritos = '';
    let noHayHistorial = '';

    getMoviesFav().length !== 0 ? noHayFavoritos = '' : noHayFavoritos = '<p>No has agregado películas a favoritos aún. ¡Explora y agrega tus favoritas!</p>';
    getVisitHistory().length !== 0 ? noHayHistorial = '' : noHayHistorial = '<p>Aún no has realizado búsquedas. ¡Empieza a explorar películas y tu historial aparecerá aquí!</p>';

    mainElement.innerHTML = `
        <section class="search-result-section" style="display:none;">
            <div class="search-result-header">
                <h3 class="category-title">Resultados</h3>  
                <button id="close-search-btn" aria-label="Cerrar resultados">✕</button>
            </div>
            <div id="search-result-carousel" class="movies-carousel"></div>
            <div id="no-search-history">
                ${noHayHistorial}
            </div>
            <div class="pagination" style="display:none;">
                <button id="prev-page-btn" disabled>← Anterior</button>
                <span id="page-indicator">Página 1</span>
                <button id="next-page-btn">Siguiente →</button>
            </div>
        </section>
        <section class="movies-section">
            <h3 class="category-title">Mis Películas Favoritas</h3>
            <div id="no-favorites">
                ${noHayFavoritos}
            </div>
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
    // NOTA: los listeners de paginación y cierre están en script.js
    // donde el DOM ya está disponible y se registran una sola vez.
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
