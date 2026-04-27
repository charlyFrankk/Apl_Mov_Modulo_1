import { validateInputs } from "../application/helpers.js";
import { getMovieDetails, getCredits } from "../application/movie-service.js";
import { movieExistsFav, removeMovieFav, saveMovieFav, readStorageFav } from "../application/storage-handler.js";

// Renderiza los datos del usuario guardados junto al favorito
const renderUserData = (movieId) => {
    const favs = readStorageFav();
    const fav = favs.find(m => m.id === movieId);
    if (!fav || !fav.userName) return '';
    return `
        <div class="fav-user-data">
            <h4>Guardado por</h4>
            <p><strong>Nombre:</strong> ${fav.userName}</p>
            <p><strong>Email:</strong> ${fav.email}</p>
            ${fav.mensaje ? `<p><strong>Mensaje:</strong> ${fav.mensaje}</p>` : ''}
        </div>
    `;
};

// Modal de formulario para capturar datos del usuario al agregar favorito
const showFavForm = (movieId, movieData, onConfirm) => {
    const formOverlay = document.createElement('div');
    formOverlay.className = 'fav-form-overlay';
    formOverlay.innerHTML = `
        <div class="fav-form">
            <h3>Agregar a Favoritos</h3>
            <p class="fav-form__subtitle">Completá tus datos para guardar esta película</p>
            <div class="fav-form__field">
                <label for="fav-name">Nombre completo <span>*</span></label>
                <input type="text" id="fav-name" placeholder="Tu nombre completo" maxlength="80">
                <span class="fav-form__error" id="err-name"></span>
            </div>
            <div class="fav-form__field">
                <label for="fav-email">Correo electrónico <span>*</span></label>
                <input type="email" id="fav-email" placeholder="tu@email.com" maxlength="100">
                <span class="fav-form__error" id="err-email"></span>
            </div>
            <div class="fav-form__field">
                <label for="fav-msg">Mensaje <span class="optional">(opcional)</span></label>
                <textarea id="fav-msg" placeholder="¿Por qué te gusta esta película?" maxlength="200" rows="3"></textarea>
                <span class="fav-form__char-count"><span id="char-count">0</span>/200</span>
                <span class="fav-form__error" id="err-msg"></span>
            </div>
            <div class="fav-form__actions">
                <button id="fav-cancel-btn" class="fav-form__btn fav-form__btn--cancel">Cancelar</button>
                <button id="fav-confirm-btn" class="fav-form__btn fav-form__btn--confirm">Confirmar</button>
            </div>
        </div>
    `;

    document.body.appendChild(formOverlay);
    requestAnimationFrame(() => formOverlay.classList.add('is-open'));

    const nameInput = formOverlay.querySelector('#fav-name');
    const emailInput = formOverlay.querySelector('#fav-email');
    const msgInput = formOverlay.querySelector('#fav-msg');
    const charCount = formOverlay.querySelector('#char-count');
    const errName = formOverlay.querySelector('#err-name');
    const errEmail = formOverlay.querySelector('#err-email');
    const errMsg = formOverlay.querySelector('#err-msg');
    
    msgInput.addEventListener('input', () => {
        charCount.textContent = msgInput.value.length;
    });

    const close = async () => {
        formOverlay.classList.remove('is-open');
        setTimeout(() => formOverlay.remove(), 250);
    };

    formOverlay.querySelector('#fav-cancel-btn').addEventListener('click', close);
    formOverlay.addEventListener('click', e => { if (e.target === formOverlay) close(); });

    formOverlay.querySelector('#fav-confirm-btn').addEventListener('click', () => {
        let valid = true;
        errName.textContent = '';
        errEmail.textContent = '';
        errMsg.textContent = '';
        let count = msgInput.value.length;
        validateInputs(nameInput, emailInput, count, errName, errEmail, errMsg) ? valid = true : valid = false;

        if (!valid) return;

        const userData = {
            userName: nameInput.value.trim(),
            email: emailInput.value.trim(),
            mensaje: msgInput.value.trim()
        };

        saveMovieFav(movieId, { ...movieData, ...userData });
        close();
        onConfirm(userData);
    });
};

// Toast de confirmación
const showToast = (msg) => {
    const toast = document.createElement('div');
    toast.className = 'fav-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    setTimeout(() => {
        toast.classList.remove('is-visible');
        setTimeout(() => toast.remove(), 400);
    }, 2800);
};

export const MovieDetails = async (movie) => {
    const detailsContainer = document.createElement('div');
    detailsContainer.classList.add('movie-details');

    const movieDetailed = await getMovieDetails(movie.id);
    const movieCredits = await getCredits(movie.id);

    const isFav = movieExistsFav(movie.id);

    detailsContainer.innerHTML = `
        <h2>${movie.title} (${movie.year})</h2>
        <div class="movie-poster">
            <img src="${movie.posterUrl}" alt="${movie.title} poster">
        </div>
        <div class="movie-info">
            <p><strong>Duración:</strong> ${movieDetailed.runtime} minutos</p>
            <p><strong>Rating:</strong> ${movie.rating}</p>
            <button class="favourite-button ${isFav ? 'is-fav' : ''}" id="favourite-button-${movie.id}">
                ${isFav ? 'Sacar de Favoritos' : 'Agregar a Favoritos'}
            </button>
            ${isFav ? renderUserData(movie.id) : '<div class="fav-user-data-placeholder"></div>'}
            <p><strong>Sinopsis:</strong> ${movieDetailed.overview}</p>
            <p><strong>Géneros:</strong> ${movieDetailed.genres.map(g => g.name).join(', ')}</p>
            <p><strong>Productora:</strong> ${movieDetailed.production_companies?.[0]?.name || 'N/A'}</p>
            <p><strong>País de origen:</strong> ${movieDetailed.origin_country}</p>
            <h3>Reparto Principal:</h3>
            ${movieCredits.cast.slice(0, 3).map(c => `<span>${c.name}</span>`).join('')}
        </div>
    `;

    const favBtn = detailsContainer.querySelector(`#favourite-button-${movie.id}`);
    const userDataPlaceholder = detailsContainer.querySelector('.fav-user-data-placeholder, .fav-user-data');

    favBtn.addEventListener('click', () => {
        if (!movieExistsFav(movie.id)) {
            // Mostrar formulario para capturar datos del usuario
            const movieData = {
                id: movie.id,
                title: movie.title,
                poster_path: movie.posterUrl.replace('https://image.tmdb.org/t/p/w500', ''),
                release_date: movie.year + '-01-01',
                vote_average: parseFloat(movie.rating.replace('⭐ ', ''))
            };
            showFavForm(movie.id, movieData, (userData) => {
                favBtn.textContent = 'Sacar de Favoritos';
                favBtn.classList.add('is-fav');
                // Inyectar datos del usuario en el detalle abierto
                const rendered = document.createElement('div');
                rendered.innerHTML = renderUserData(movie.id);
                userDataPlaceholder.replaceWith(rendered.firstElementChild);
                showToast('¡Película agregada a favoritos!');
                document.getElementById('no-favorites').innerHTML = '';
                // Re-renderizar carrusel de favoritos sin recargar
                refreshFavoritesCarousel();
            });
        } else {
            removeMovieFav(movie.id);
            favBtn.textContent = 'Agregar a Favoritos';
            favBtn.classList.remove('is-fav');
            // Quitar datos del usuario del detalle
            const existingData = detailsContainer.querySelector('.fav-user-data');
            if (existingData) {
                const ph = document.createElement('div');
                ph.className = 'fav-user-data-placeholder';
                existingData.replaceWith(ph);
            }
            showToast('Película eliminada de favoritos.');
            document.getElementById('no-favorites').innerHTML = '<p>No has agregado películas a favoritos aún. ¡Explora y agrega tus favoritas!</p>';
            refreshFavoritesCarousel();
        }
    });

    return detailsContainer;
};

// Re-renderiza el carrusel de favoritos sin recargar la página
async function refreshFavoritesCarousel() {
    const { fillCarousel, getFavoriteMoviesDetails } = await import('../application/helpers.js');
    const favMovies = await getFavoriteMoviesDetails();
    await fillCarousel('favorites-carousel', favMovies);
}
