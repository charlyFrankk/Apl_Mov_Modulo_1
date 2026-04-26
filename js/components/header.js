import { storage, readHistory } from "../application/storage-handler.js";
import { fillCarousel, fillGrid, getHistorialMoviesDetails } from "../application/helpers.js";
import { searchMoviesWithMeta, searchByGenreWithMeta } from "../application/movie-service.js";

export let searchState = {
    query: '',
    type: 'text',
    currentPage: 1,
    totalPages: 1
};

export const executeSearch = async () => {
    // vuelvo a mostrar la paginación por si estaba oculta por el historial
    document.querySelector('.pagination').style.display = 'flex';
    const searchResultSection = document.getElementsByClassName('search-result-section')[0];
    const hint = searchResultSection.querySelector('.category-title small');
    hint.textContent = ` - "${searchState.query}"`;

    let result;
    if (searchState.type === 'text') {
        result = await searchMoviesWithMeta(searchState.query, searchState.currentPage);
    } else {
        result = await searchByGenreWithMeta(searchState.query, searchState.currentPage);
    }

    searchState.totalPages = Math.min(result.totalPages, 20);
    searchResultSection.style.display = 'block';
    fillGrid('search-result-carousel', result.movies);
    updatePagination();
    searchResultSection.scrollIntoView({ behavior: 'smooth' });
};

export const updatePagination = () => {
    document.getElementById('page-indicator').textContent =
        `Página ${searchState.currentPage} de ${searchState.totalPages}`;
    document.getElementById('prev-page-btn').disabled = searchState.currentPage <= 1;
    document.getElementById('next-page-btn').disabled = searchState.currentPage >= searchState.totalPages;
};

export const Header = () => {
    const userData = storage.get('CFMovieQuest_user');
    const userName = userData?.name || 'Invitado';
    const headerContainer = document.querySelector('.header');
    if (headerContainer) {
        headerContainer.style.display = 'grid';
    }
    headerContainer.innerHTML = `
        <section class="header-row-top">
            <div class="logo" id="logo">
                <img src="./assets/logo.jpg" alt="Logo de la aplicación" class="logo-image">
            </div>
            <div class="others">
                <button id="historial-button">Historial</button>
                <button id="contact-button">Contacto</button>
                
            </div>
            <div class="header-user">
                <div id="user-name-display"><span id="user-name">${userName}</span></div>
            </div>
        </section>
        <section class="search-bar">
            <h2 class="section-title">Base de películas</h2>
            <div class="container-busqueda">
                <input type="text" id="search-input" placeholder="Buscar película por título y filtros...">
                <button id="search-button">Buscar</button>
            </div>
        </section>
        <section class="fast-search-buttons">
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
        </section>
    `;

    // búsqueda por género
    headerContainer.addEventListener('click', async (e) => {
        if (e.target.className === 'fast-search-button') {
            const category = e.target.getAttribute('data-category');
            searchState = { query: category, type: 'genre', currentPage: 1, totalPages: 1 };
            await executeSearch();
        }
    });

    // historial
    headerContainer.addEventListener('click', async (e) => {
        if (e.target.id === 'historial-button') {
            const searchResultSection = document.getElementsByClassName('search-result-section')[0];
            const categoryTitle = document.querySelector('.search-result-section .category-title');
            categoryTitle.textContent = "Historial de búsquedas";
            categoryTitle.appendChild(document.createElement('small')).textContent = '';
            searchResultSection.style.display = 'block';
            // ocultamos la paginación porque el historial no tiene paginación
            document.querySelector('.pagination').style.display = 'none';
            const moviesDetails = await getHistorialMoviesDetails();
            fillCarousel('search-result-carousel', moviesDetails);
        }
    });

    // búsqueda por texto
    headerContainer.querySelector('#search-button').addEventListener('click', async () => {
        const query = headerContainer.querySelector('#search-input').value;
        if (query.trim() !== '') {
            searchState = { query, type: 'text', currentPage: 1, totalPages: 1 };
            await executeSearch();
        }
    });

    headerContainer.querySelector('#logo')?.addEventListener('click', () => {
        location.reload();
    });

    headerContainer.querySelector('#logout-button')?.addEventListener('click', () => {
        storage.remove('CFMovieQuest_user');
        location.reload();
    });

    return headerContainer;
};