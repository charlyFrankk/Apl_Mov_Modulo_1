import { createMovieCard } from './movie-card.js';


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
            <section class="movies-section">
                <h3 class="category-title">Tendencias</h3>
                <div id="dynamic-grid" class="movies-carousel">
                    </div>
            </section>
        `;
        console.log("Estructura de carrusel inyectada correctamente.");
    }
} 

export const Main = async () => {
    renderMainStructure();

    const container = document.getElementById('dynamic-grid');

    if (container) {
        container.innerHTML = ''; // Limpieza
        mockMovies.forEach(movie => {
            const card = createMovieCard(movie);
            container.appendChild(card);
        });
        console.log("Cards inyectadas en el carrusel.");
    }
};