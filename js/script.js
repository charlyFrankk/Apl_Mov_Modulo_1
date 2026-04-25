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
    
    const overlay = document.getElementById('movie-modal-overlay');
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });
    function closeModal() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    // Escuchamos el evento de login exitoso
    window.addEventListener('userLoginSuccess', checkAuth);

    // EJECUCIÓN INICIAL: Esto es lo que faltaba para que arranque
    checkAuth();

});


