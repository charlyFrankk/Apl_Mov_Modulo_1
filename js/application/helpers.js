import { createMovieCard } from "../components/movie-card.js";
import { getMovieDetails } from "./movie-service.js";
import { readHistory, getMoviesFav } from "./storage-handler.js";

export const validateInputs = (nameInput, emailInput, charCount, errName, errEmail, errMsg) => {
    // Nombre es requerido
    if (!nameInput.value.trim()) {
        errName.textContent = 'El nombre es requerido.';
        return false;
    }

    // Regex: solo letras, espacios y apostrofe
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ' ]+$/;
    if (!nameRegex.test(nameInput.value.trim())) {
        errName.textContent = 'El nombre solo puede contener letras, espacios y apóstrofe.';
        return false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        errEmail.textContent = 'El correo es requerido.';
        return false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = 'Formato de correo inválido.';
        return false;
    }

    if (charCount > 200) {
        errMsg.textContent = 'El mensaje no puede exceder los 200 caracteres.';
        return false;
    }

    return true;
};

export const fillCarousel = async (containerId, movies) => {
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

export const getHistorialMoviesDetails = async () => {
    const historial = readHistory();
    const movies = await Promise.all(
        historial.map(hist => getMovieDetails(hist.id))
    );

    return movies.map((movie, index) => ({
        ...movie,
        ...historial[index]
    }));
};


export const getFavoriteMoviesDetails = async () => {
    const favorites = getMoviesFav();
    const movies = await Promise.all(
        favorites.map(fav => getMovieDetails(fav.id))
    );

    return movies.map((movie, index) => ({
        ...movie,
        ...favorites[index]
    }));
};

export const fillGrid = async (containerId, movies) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.remove('movies-carousel');
    container.classList.add('movies-grid');
    if (!movies || movies.length === 0) {
        container.innerHTML = '<p class="empty-message">No se encontraron resultados para tu búsqueda.</p>';
        return;
    }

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
};