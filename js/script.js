import { getMovieDetails, getNowPlayingMovies, getPopularMovies, getWatchProviders } from './application/movie-service.js';
import { storage } from './application/storage-handler.js';
import { Header } from './components/header.js';
import { renderLogin } from './components/login.js';
import { Main } from './components/main.js';

document.addEventListener('DOMContentLoaded', function () {
    function checkAuth() {
        const user = storage.get('CFMovieQuest_user');

        if (user && user.loggedIn) {
            console.log("Usuario recuperado:", user.name);

            // 1. Ocultamos el login
            const loginContainer = document.getElementById('login-container');
            if (loginContainer) {
                loginContainer.style.display = 'none';
            }

            Header();

            // 2. Ejecutamos el componente Main (que ya trae el esqueleto y las cards)
            Main();

        } else {
            renderLogin();
        }
    }

    // Escuchamos el evento de login exitoso
    window.addEventListener('userLoginSuccess', checkAuth);

    // EJECUCIÓN INICIAL: Esto es lo que faltaba para que arranque
    checkAuth();

    document.getElementById('logo')?.addEventListener('click', () => {
        location.reload();
    });

    document.getElementById('logout-button')?.addEventListener('click', () => {
        storage.remove('CFMovieQuest_user');
        location.reload();
    });

});


