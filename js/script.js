import { Header, executeSearch, searchState, updatePagination } from './components/header.js';
import { Main } from './components/main.js';

document.addEventListener('DOMContentLoaded', async function () {

    Header();
    await Main();
    // botones de paginación
    document.getElementById('next-page-btn').addEventListener('click', async () => {
        if (searchState.currentPage < searchState.totalPages) {
            searchState.currentPage++;
            await executeSearch();
        }
    });

    document.getElementById('prev-page-btn').addEventListener('click', async () => {
        if (searchState.currentPage > 1) {
            searchState.currentPage--;
            await executeSearch();
        }
    });
    // boron cerrar del resultado de búsqueda
    document.getElementById('close-search-btn').addEventListener('click', () => {
        const section = document.querySelector('.search-result-section');
        section.querySelector('#search-result-carousel').innerHTML = '';
        section.style.display = 'none';
    });
    // modal detalle
    const overlay = document.getElementById('movie-modal-overlay');
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });

    function closeModal() {
        if (document.querySelector('.search-result-section').style.display === 'block' &&
            document.querySelector('.search-result-section .category-title').textContent === 'Historial de visitas') {
            document.querySelector('#historial-button').click();
        }
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
    }

});