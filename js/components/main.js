import { createMovieCard } from './movie-card.js';
import { getPopularMovies, getNowPlayingMovies } from '../application/movie-service.js';


export function renderMainStructure() {
    const mainElement = document.querySelector('main');
    if (mainElement) {
        mainElement.innerHTML = `
           <section class="search-section">
                <h2 class="section-title">Base de películas</h2>
                <div class="container-busqueda">
                    <input type="text" id="search-input" placeholder="Buscar película...">
                    <button id="search-button">Buscar</button>
                </div>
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

export const Main = async () => {
    renderMainStructure();
    // 2.  la data real de Charly (paralelo para más velocidad Promise, tengo que ver bien como maneja el sincronismo la promesa
    const [popularMovies, nowPlaying] = await Promise.all([
        getPopularMovies(),
        getNowPlayingMovies()
    ]);
// 3. Llenamos los carruseles
    fillCarousel('popular-carousel', popularMovies);
    fillCarousel('now-playing-carousel', nowPlaying);
};
function fillCarousel(containerId, movies) {
    const container = document.getElementById(containerId);
    if (container && movies) {
        movies.forEach(movie => {
            // Adapto el objeto de Charly a lo que espera  createMovieCard
            const movieData = {
                title: movie.title,
                year: movie.release_date ? movie.release_date.split('-')[0] : 'N/A',
                duration: "Ver detalle", // TMDB no manda duración en el listado
                posterUrl: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                rating: `⭐ ${movie.vote_average.toFixed(1)}`
            };
            container.appendChild(createMovieCard(movieData));
        });
    }
}