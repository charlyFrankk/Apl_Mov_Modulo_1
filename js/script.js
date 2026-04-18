import { storage } from './application/storage-handler.js';
import { renderLogin } from './components/login.js';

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