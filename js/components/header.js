import { storage, getVisitHistory } from "../application/storage-handler.js";
import { renderContact } from "./contact.js";
import { fillCarousel, fillGrid, getHistorialMoviesDetails } from "../application/helpers.js";
import { searchMoviesWithMeta, searchByGenreWithMeta } from "../application/movie-service.js";

// Objeto único exportado por referencia — main.js lo lee reactivamente
export const searchState = {
    query: '',
    type: 'text',
    currentPage: 1,
    totalPages: 1
};
const invalidChars = /[<>{}[\]\\\/;`=*]/; //

// Actualiza el título sin depender de elementos hijo
const setResultTitle = (title) => {
    const categoryTitle = document.querySelector('.search-result-section .category-title');
    if (categoryTitle) categoryTitle.textContent = title;
};

// Restaura el contenedor al modo carrusel horizontal
const setCarouselMode = () => {
    const el = document.getElementById('search-result-carousel');
    if (!el) return;
    el.classList.remove('movies-grid');
    el.classList.add('movies-carousel');
};

export const executeSearch = async () => {
    const noHistory = document.getElementById('no-search-history');
    if (noHistory) noHistory.innerHTML = '';  // limpia mensaje de "no hay historial" al hacer una búsqueda nueva
    const pagination = document.querySelector('.pagination');
    if (pagination) pagination.style.display = 'flex';

    const label = searchState.type === 'genre'
        ? `Género: ${searchState.query}`
        : `Búsqueda: "${searchState.query}"`;
    setResultTitle(label);

    let result;
    if (searchState.type === 'text') {
        result = await searchMoviesWithMeta(searchState.query, searchState.currentPage);
    } else {
        result = await searchByGenreWithMeta(searchState.query, searchState.currentPage);
    }

    searchState.totalPages = Math.min(result.totalPages, 20);

    const searchResultSection = document.querySelector('.search-result-section');
    if (searchResultSection) searchResultSection.style.display = 'block';

    fillGrid('search-result-carousel', result.movies);
    updatePagination();
    searchResultSection?.scrollIntoView({ behavior: 'smooth' });
};

export const updatePagination = () => {
    const indicator = document.getElementById('page-indicator');
    const prev = document.getElementById('prev-page-btn');
    const next = document.getElementById('next-page-btn');
    if (indicator) indicator.textContent = `Página ${searchState.currentPage} de ${searchState.totalPages}`;
    if (prev) prev.disabled = searchState.currentPage <= 1;
    if (next) next.disabled = searchState.currentPage >= searchState.totalPages;
};

export const Header = () => {
    const userData = storage.get('CFMovieQuest_user');
    const userName = userData?.name || 'Aplicaciones Moviles UNAJ 2026';
    const headerContainer = document.querySelector('.header');
    if (headerContainer) headerContainer.style.display = 'grid';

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
                <input type="text" id="search-input" placeholder="Escribe algo para buscar...">
                <button id="search-button">Buscar</button>
            </div>
            <span id="search-error" class="search-error"></span>
        </section>
        <section class="fast-search-buttons-wrapper">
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
            <button class="fast-search-button" data-category="Bélica">Bélica</button>
        </div>
        </section>
    `;

    // Búsqueda por género
    headerContainer.addEventListener('click', async (e) => {
        if (e.target.classList.contains('fast-search-button')) {
            const category = e.target.getAttribute('data-category');
            searchState.query = category;
            searchState.type = 'genre';
            searchState.currentPage = 1;
            searchState.totalPages = 1;
            await executeSearch();
        }
    });

    // Historial
    headerContainer.addEventListener('click', async (e) => {
        if (e.target.id === 'historial-button') {
            const searchResultSection = document.querySelector('.search-result-section');
            const pagination = document.querySelector('.pagination');

            if (getVisitHistory().length == 0) {
                document.getElementById('no-search-history').innerHTML = '<p>Aún no has realizado búsquedas. ¡Empieza a explorar películas y tu historial aparecerá aquí!</p>';
            }else{
                document.getElementById('no-search-history').innerHTML = '';
            }

            setResultTitle('Historial de visitas');
            if (searchResultSection) searchResultSection.style.display = 'block';
            if (pagination) pagination.style.display = 'none';

            // Restaurar modo carrusel ANTES de llenar
            setCarouselMode();

            const moviesDetails = await getHistorialMoviesDetails();
            fillCarousel('search-result-carousel', moviesDetails);

            searchResultSection?.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // función de validación del search
    const validateSearch = (query) => {
        const searchError = document.getElementById('search-error');
  
        
        if (!query) {
            searchError.textContent = 'Por favor ingresá un término de búsqueda.';
            return false;
        }
        if (query.length < 2) {
            searchError.textContent = 'La búsqueda debe tener al menos 2 caracteres.';
            return false;
        }
        const invalidChars = /[<>{}[\]\\\/;`=]/;
        if (invalidChars.test(query)) {
            searchError.textContent = 'La búsqueda contiene caracteres no permitidos.';
            return false;
        }
        searchError.textContent = '';
        return true;
    };

    // búsqueda por texto — botón
    headerContainer.querySelector('#search-button').addEventListener('click', async () => {
        const query = headerContainer.querySelector('#search-input').value.trim();
        if (!validateSearch(query)) return;
        searchState.query = query;
        searchState.type = 'text';
        searchState.currentPage = 1;
        searchState.totalPages = 1;
        await executeSearch();
    });


    // búsqueda por texto — Enter
    headerContainer.querySelector('#search-input').addEventListener('keydown', async (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (!validateSearch(query)) return;
            searchState.query = query;
            searchState.type = 'text';
            searchState.currentPage = 1;
            searchState.totalPages = 1;
            await executeSearch();
        }
    });

    // limpiar error mientras escribe
    headerContainer.querySelector('#search-input').addEventListener('input', () => {
        document.getElementById('search-error').textContent = '';
    });
    headerContainer.querySelector('#logo')?.addEventListener('click', () => location.reload());

    headerContainer.querySelector('#logout-button')?.addEventListener('click', () => {
        storage.remove('CFMovieQuest_user');
        location.reload();
    });

    headerContainer.querySelector('#contact-button')?.addEventListener('click', () => {
        renderContact();
    });

    // Indicador de scroll en fast-search
    const fastScroll = headerContainer.querySelector('.fast-search-buttons');
    const fastWrapper = headerContainer.querySelector('.fast-search-buttons-wrapper');
    if (fastScroll && fastWrapper) {
        const checkScroll = () => {
            const atEnd = fastScroll.scrollLeft + fastScroll.clientWidth >= fastScroll.scrollWidth - 4;
            fastWrapper.classList.toggle('at-end', atEnd);
        };
        fastScroll.addEventListener('scroll', checkScroll, { passive: true });
        checkScroll();
    }

    return headerContainer;
};
