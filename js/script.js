import { getMovieDetails, getNowPlayingMovies, getPopularMovies, getWatchProviders } from './application/movie-service.js';
import { saveMovieId, getMovieIds, removeMovieId } from './application/storage-handler.js';
import { storage } from './application/storage-handler.js';
import { renderLogin } from './components/login.js';
import { Main } from './components/main.js'; 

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

    if (user && user.loggedIn) {
        console.log("Usuario recuperado:", user.name);
        
        // 1. Ocultamos el login
        const loginContainer = document.getElementById('login-container');
        if (loginContainer) {
            loginContainer.style.display = 'none';
        }

        // 2. Ejecutamos el componente Main (que ya trae el esqueleto y las cards)
        Main(); 

    } else {
        renderLogin();
    }
}

// Escuchamos el evento de login exitoso
window.addEventListener('userLoginSuccess', checkAuth);

<<<<<<< HEAD
// EJECUCIÓN INICIAL
checkAuth();
=======
// EJECUCIÓN INICIAL: Esto es lo que faltaba para que arranque
checkAuth();
>>>>>>> origin/main
