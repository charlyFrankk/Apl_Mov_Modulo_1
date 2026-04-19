import { storage } from './application/storage-handler.js';
import { renderLogin } from './components/login.js';
import { Main } from './components/main.js'; 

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

// EJECUCIÓN INICIAL
checkAuth();