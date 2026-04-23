import { getMovieDetails, getCredits } from "../application/movie-service.js";
import { movieExists, removeMovie, saveMovie } from "../application/storage-handler.js";
import { resetMainContext } from "../application/helpers.js";   
export const MovieDetails = async (movie) => {
    const detailsContainer = document.createElement('div');
    detailsContainer.classList.add('movie-details');

    const movieDetailed = await getMovieDetails(movie.id);
    const movieCredits = await getCredits(movie.id);

    detailsContainer.innerHTML = `
      <div class="movie-details__header">
        <button id="back-button" class="close-modal-btn-floating" aria-label="Cerrar detalle">
            &times;
        </button>
        </div>
        <section class="search-result-section" style="display:none;">
            <h3 class="category-title">Resultados de la busqueda</h3>
            <div id="search-result-carousel" class="movies-carousel"></div>
        </section>
        <h2>${movie.title} (${movie.year})</h2>
        <p><strong>Duración:</strong> ${movieDetailed.runtime} minutos</p>
        <p><strong>Rating:</strong> ${movie.rating}</p>
        <img src="${movie.posterUrl}" alt="${movie.title} poster">
        <button class="favourite-button" id="favourite-button-${movie.id}">Agregar a Favoritos</button>
        <p><strong>Sinopsis:</strong> ${movieDetailed.overview}</p>
        <p><strong>Géneros:</strong> ${movieDetailed.genres.map(g => g.name).join(', ')}</p>
        <p><strong>Productora:</strong> ${movieDetailed.production_companies?.[0]?.name || "NA"}</p>
        <p><strong>País de origen:</strong> ${movieDetailed.origin_country}</p>
        <h3>Reparto Principal:</h3>
        ${movieCredits.cast.slice(0, 3).map(c => `<span>${c.name}</span>`).join('')}
        
        `;
    // LÓGICA DE CIERRE SIN RECARGAR
    detailsContainer.querySelector('#back-button').addEventListener('click', () => {
        const mainElement = document.querySelector('main');
        
        // 1. Eliminamos el detalle del DOM
        detailsContainer.remove();
        
        // 2. Volvemos a mostrar todas las secciones que ocultamos
        Array.from(mainElement.children).forEach(child => {
            // Si es la sección de búsqueda, solo la mostramos si tiene contenido
            if (child.classList.contains('search-result-section')) {
                const hasResults = child.querySelector('.movies-carousel').children.length > 0;
                if (hasResults) child.style.display = 'block';
            } else {
                child.style.display = 'block';
            }
        });
    });
    if (movieExists(movie.id)) {
        detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Sacar de Favoritos";
    }

    detailsContainer.querySelector(`#favourite-button-${movie.id}`).addEventListener('click', () => {
        if (!movieExists(movie.id)) {
            // INFO MOCKEADA PARA GUARDAR PELÍCULA, HAY QUE REEMPLAZARLA POR LA REAL,
            // CON LOS DATOS QUE SEAN NECESARIOS PARA MOSTRAR EN FAVORITOS Y DETALLE
            const movieData = {
                name: "Carlos Franco",
                email: "PEPE@franco.com",
                mensaje: "Me gusta esta película"
            }
            saveMovie(movie.id, movieData);
            detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Sacar de Favoritos";
        } else {
            removeMovie(movie.id);
            detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Agregar a Favoritos";
        }
    });
    // LLAMADA A LA CÁPSULA EN EL BOTÓN VOLVER
    detailsContainer.querySelector('#back-button').addEventListener('click', () => {
        resetMainContext(); // Limpia el detalle y desoculta el Main
    });
    return detailsContainer;

}
