import { getMovieDetails, getNowPlayingMovies, getPopularMovies, getWatchProviders } from './application/movie-service.js';
import { saveMovieId, getMovieIds, removeMovieId } from './application/storage-handler.js';
import { storage } from './application/storage-handler.js';
import { renderLogin } from './components/login.js';

document.addEventListener('DOMContentLoaded', function () {
    // getPopularMovies().then(movies => {
    //     console.log("Películas populares:", movies);
    // });

    // getNowPlayingMovies().then(movies => {
    //     console.log("Películas en cartelera:", movies);
    // });

    // getMovieDetails(1193501).then(movie => {
    //     console.log("Detalles de la película:", movie);
    //     document.getElementsByClassName("main")[0].innerHTML = `
    //         <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title} poster" class="movie-poster">
    //     `;
        
    // });

    getWatchProviders(1193501).then(providers => {
        console.log("Proveedores de streaming:", providers);
    });

    saveMovieId(1193501);
    removeMovieId(12345);
    console.log("IDs de películas guardados:", getMovieIds());

});

document.addEventListener('change', async e => {

});


function checkAuth() {
    const user = storage.get('unaj_user');

    // Verificamos si existe el usuario y si está marcado como logueado
    if (user && user.loggedIn) {
        console.log("Usuario recuperado:", user.name);
        // Aquí podrías llamar a renderSidebar(user.name) o renderHome()
        document.getElementById('login-container').style.display = 'none';
    } else {
        renderLogin();
    }
}

// Escuchamos el evento por si el usuario se loguea después de cargar la página
window.addEventListener('userLoginSuccess', checkAuth);

// EJECUCIÓN INICIAL: Esto es lo que faltaba para que arranque
checkAuth();
