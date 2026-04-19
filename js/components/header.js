import { searchMovies, searchMoviesByGenre } from "../application/movie-service.js";
import { storage } from "../application/storage-handler.js";
import { createMovieCard } from "./movie-card.js";
import { fillCarousel } from "../application/helpers.js";

export const Header = () => {
    const userData = storage.get('CFMovieQuest_user');
    const userName = userData?.name || 'Invitado';
    const headerContainer = document.querySelector('.header');
    if (headerContainer) {
        headerContainer.style.display = 'grid';
    }
    headerContainer.innerHTML =
    `
    <div class="logo" id="logo">
    <img src="../assets/logo.jpg" alt="Logo de la aplicación" class="logo-image">
    </div>
    <div class="others">
        <button id="historial-button">Historial</button>
        <button id="contact-button">Contacto</button>
    </div>
    <div class="header-user">
        <div id="user-name-display"><span id="user-name">${userName}</span></div>
        <button id="logout-button">Cerrar sesión</button>
    </div>
    <div class="search-bar">
        <h2 class="section-title">Base de películas</h2>
        <div class="container-busqueda">
            <input type="text" id="search-input" placeholder="Buscar película por título y filtros...">
            <button id="search-button">Buscar</button>
        </div>
    </div>
    <div class="fast-search-buttons">
        <button class="fast-search-button" data-category="Acción">Acción</button>
        <button class="fast-search-button" data-category="Aventura">Aventura</button>
        <button class="fast-search-button" data-category="Animación">Animación</button>
        <button class="fast-search-button" data-category="Crimen">Crimen</button>
        <button class="fast-search-button" data-category="Documental">Documental</button>
        <button class="fast-search-button" data-category="Drama">Drama</button>
        <button class="fast-search-button" data-category="Familia">Familia</button>
        <button class="fast-search-button" data-category="Fantasía">Fantasía</button>
        <button class="fast-search-button" data-category="Terror">Terror</button>
        <button class="fast-search-button" data-category="Misterio">Misterio</button>
        <button class="fast-search-button" data-category="Romance">Romance</button>
        <button class="fast-search-button" data-category="Ciencia ficción">Ciencia ficción</button>
        <button class="fast-search-button" data-category="Suspenso">Suspenso</button>
    </div>
    `;

    headerContainer.addEventListener('click', async (e) => {
        if (e.target.className === 'fast-search-button') {
            const category = e.target.getAttribute('data-category');
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            searchResultSection.style.display = 'block';
            const movies = await searchMoviesByGenre(category);
            fillCarousel('search-result-carousel', movies);
        }
    });

    headerContainer.querySelector('#search-button').addEventListener('click', async () => {
        const query = headerContainer.querySelector('#search-input').value;
        if (query.trim() !== '') {
            
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            searchResultSection.style.display = 'block';
            const movies = await searchMovies(query);
            fillCarousel('search-result-carousel', movies);
        }
    });

    return headerContainer;
}