import { Header } from './components/header.js';
import { Main } from './components/main.js';

document.addEventListener('DOMContentLoaded', function () {

    Header();
    Main();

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

});


