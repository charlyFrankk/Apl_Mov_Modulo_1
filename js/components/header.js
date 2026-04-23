import { searchMovies, searchMoviesByGenre } from "../application/movie-service.js";
import { storage } from "../application/storage-handler.js";
import { createMovieCard } from "./movie-card.js";
import { getMovieDetails } from "../application/movie-service.js";
import { resetMainContext } from "../application/helpers.js";
import { fillCarousel, fillGrid } from "../application/helpers.js";


export const Header = () => {
    const userData = storage.get('CFMovieQuest_user');
    const userName = userData?.name || 'Invitado';
    const headerContainer = document.querySelector('.header');
    if (headerContainer) {
        headerContainer.style.display = 'grid';
    }
    headerContainer.innerHTML =
        `
        <div class="header-row-top">
    <div class="logo" id="logo">
    <img src="./assets/logo.jpg" alt="Logo de la aplicación" class="logo-image">
    </div>
    <div class="others">
        <button id="historial-button">Historial</button>
        <button id="contact-button">Contacto</button>
        <button id="logout-button">Cerrar sesión</button>
    </div>
    <div class="header-user">
        <div id="user-name-display"><span id="user-name">${userName}</span></div>
    </div>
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
        <button class="fast-search-button" data-category="Suspense">Suspenso</button>
    </div>
    `;

    headerContainer.addEventListener('click', async (e) => {
        if (e.target.className === 'fast-search-button') {
             resetMainContext(); // <-- Esto elimina cualquier detalle abierto antes de mostrar resultados

            const category = e.target.getAttribute('data-category');
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            const categoryTitle = document.querySelector(
                ".search-result-section .category-title"
            );
            categoryTitle.textContent = "Resultados de la busqueda";
            categoryTitle.appendChild(document.createElement('small')).textContent = '';
            const hint = searchResultSection.querySelector('.category-title small');
            hint.textContent = ` - "${category}"`;
            searchResultSection.style.display = 'block';
            const movies = await searchMoviesByGenre(category);
            fillGrid('search-result-carousel', movies);
        }
    });

    headerContainer.addEventListener('click', async (e) => {
        if (e.target.id === 'historial-button') {
            const category = e.target.getAttribute('data-category');
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            const categoryTitle = document.querySelector(
                ".search-result-section .category-title"
            );
            categoryTitle.textContent = "Historial de busquedas";
            categoryTitle.appendChild(document.createElement('small')).textContent = '';
            searchResultSection.style.display = 'block';
            const movies = await storage.get('CFMovieQuest_searchHistory');
            const moviesDetails = await getHistorialMoviesDetails(movies);
            fillCarousel('search-result-carousel', moviesDetails);
        }
    });

    headerContainer.querySelector('#search-button').addEventListener('click', async () => {
        const query = headerContainer.querySelector('#search-input').value;
        if (query.trim() !== '') {
            resetMainContext(); // <-- Esto elimina cualquier detalle abierto antes de mostrar resultados
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            const hint = searchResultSection.querySelector('.category-title small');
            hint.textContent = ` - "${query}"`;
            searchResultSection.style.display = 'block';
            const movies = await searchMovies(query);
            fillGrid('search-result-carousel', movies);
        }
    });

    const readHistorial = () => {
      try {
        const stored = localStorage.getItem("CFMovieQuest_historicMovies");
        return stored ? JSON.parse(stored) : [];
      } catch (error) {
        console.error("Error al leer historial:", error);
        return [];
      }
    };
    
    const getHistorialMoviesDetails = async () => {
      const historial = readHistorial();
      const movies = await Promise.all(
        historial.map(hist => getMovieDetails(hist.id))
      );
    
      return movies.map((movie, index) => ({
        ...movie,
        ...historial[index]
      }));
    };

    headerContainer.querySelector('#logo')?.addEventListener('click', () => {
        location.reload();
    });

    headerContainer.querySelector('#logout-button')?.addEventListener('click', () => {
        storage.remove('CFMovieQuest_user');
        location.reload();
    });

    return headerContainer;
}