import { storage } from '../application/storage-handler.js';

export function renderLogin() {
    const container = document.getElementById('login-container');
    
    if (container) {
        // Mostramos el contenedor por si estaba oculto
        container.style.display = 'flex'; 

        container.innerHTML = `
            <div class="logo" id="logo">
                <img src="../assets/logo.jpg" alt="Logo de la aplicación" class="logo-image">
            </div>
            <form id="login-form">
                <h2>Iniciar Sesión</h2>
                <input type="text" id="username" placeholder="Tu nombre" required>
                <input type="password" id="password" placeholder="Tu contraseña" required>
                <button type="submit">Entrar</button>
            </form>
        `;
        
        const form = document.getElementById('login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();/*no hace su comportamiento por default o sea no se recarga */
            console.log('Formulario enviado sin recargar la página');

            const usernameInput = document.getElementById('username').value;

            // Guardamos usando el Handler
            storage.save('CFMovieQuest_user', { 
                name: usernameInput, 
                loggedIn: true 
            });

            // Avisamos al orquestador (script.js) que el login fue exitoso
            window.dispatchEvent(new Event('userLoginSuccess'));
            
            // Ocultamos el login
            container.style.display = 'none';
            
            console.log("Login exitoso para:", usernameInput);
        });
    }
}