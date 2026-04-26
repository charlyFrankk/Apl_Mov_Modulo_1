import { createMovieCard } from './movie-card.js';
import { getPopularMovies, getNowPlayingMovies, getMovieDetails } from '../application/movie-service.js';
import { fillCarousel } from '../application/helpers.js';
import { getFavoriteMoviesDetails } from  '../application/helpers.js';

export function renderMainStructure() {
    const mainElement = document.querySelector('main');
    if (mainElement) {
        mainElement.innerHTML = `
            <section class="search-result-section" style="display:none;">
                <h3 class="category-title">Resultados de la busqueda <small></small></h3>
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
            <!-- aca charly creas una tira dinamica. desde acá -->
            <section class="movies-section">
                <h3 class="category-title">Tendencias Populares</h3>
                <div id="popular-carousel" class="movies-carousel"></div>
            </section>
             <!-- hasta aca --->
            <section class="movies-section">
                <h3 class="category-title">En Cartelera</h3>
                <div id="now-playing-carousel" class="movies-carousel"></div>
            </section>
        `;
        console.log("Estructura de carrusel inyectada correctamente.");
    }
} 
    // botones de paginación
    document.getElementById('next-page-btn').addEventListener('click', async () => {
        if (searchState.currentPage < searchState.totalPages) {
            searchState.currentPage++;
            await executeSearch();
        }
    });
export const Main = async () => {
    renderMainStructure();
    // 2.  la data real de Charly (paralelo para más velocidad Promise, tengo que ver bien como maneja el sincronismo la promesa
    const [popularMovies, nowPlaying] = await Promise.all([
        getPopularMovies(),
        getNowPlayingMovies()
    ]);
    
    const favoritesMovies = await getFavoriteMoviesDetails();

// 3. Llenamos los carruseles
    await fillCarousel('favorites-carousel', favoritesMovies);
    await fillCarousel('popular-carousel', popularMovies);
    await fillCarousel('now-playing-carousel', nowPlaying);
};
