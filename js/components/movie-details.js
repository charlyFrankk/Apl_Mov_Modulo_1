import { getMovieDetails, getCredits } from "../application/movie-service.js";
import { movieExistsFav, removeMovieFav, saveMovieFav } from "../application/storage-handler.js";

export const MovieDetails = async (movie) => {
    const detailsContainer = document.createElement('div');
    detailsContainer.classList.add('movie-details');

    const movieDetailed = await getMovieDetails(movie.id);
    const movieCredits = await getCredits(movie.id);

    detailsContainer.innerHTML = `
            <h2>${movie.title} (${movie.year})</h2>
            <div class="movie-poster">
                <img src="${movie.posterUrl}" alt="${movie.title} poster">
            </div>
            <div class="movie-info">
                <p><strong>Duración:</strong> ${movieDetailed.runtime} minutos</p>
                <p><strong>Rating:</strong> ${movie.rating}</p>
                <button class="favourite-button" id="favourite-button-${movie.id}">Agregar a Favoritos</button>
                <p><strong>Sinopsis:</strong> ${movieDetailed.overview}</p>
                <p><strong>Géneros:</strong> ${movieDetailed.genres.map(g => g.name).join(', ')}</p>
                <p><strong>Productora:</strong> ${movieDetailed.production_companies?.[0]?.name || "NA"}</p>
                <p><strong>País de origen:</strong> ${movieDetailed.origin_country}</p>
                <h3>Reparto Principal:</h3>
                ${movieCredits.cast.slice(0, 3).map(c => `<span>${c.name}</span>`).join('')}
            </div>
        `;
    
    if (movieExistsFav(movie.id)) {
        detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Sacar de Favoritos";
    }

    detailsContainer.querySelector(`#favourite-button-${movie.id}`).addEventListener('click', () => {
        if (!movieExistsFav(movie.id)) {
            // INFO MOCKEADA PARA GUARDAR PELÍCULA, HAY QUE REEMPLAZARLA POR LA REAL,
            // CON LOS DATOS QUE SEAN NECESARIOS PARA MOSTRAR EN FAVORITOS Y DETALLE
            const movieData = {
                name: "Carlos Franco",
                email: "PEPE@franco.com",
                mensaje: "Me gusta esta película"
            }
            saveMovieFav(movie.id, movieData);
            detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Sacar de Favoritos";
        } else {
            removeMovieFav(movie.id);
            detailsContainer.querySelector(`#favourite-button-${movie.id}`).textContent = "Agregar a Favoritos";
        }
    });

    return detailsContainer;

}
