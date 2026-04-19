
export function createMovieCard(movie) {
    const card = document.createElement('div');
    card.classList.add('movie-card'); // le asigno la clase CSS

    // le inyecto el contenido dinámico
    card.innerHTML = `
        <div class="movie-card__poster">
            <img src="${movie.posterUrl}" alt="${movie.title}" loading="lazy">
            
            <div class="movie-card__overlay">
                <span class="movie-card__rating">${movie.rating}</span>
            </div>
        </div>

        <div class="movie-card__info">
            <p class="movie-card__duration">${movie.duration}</p>
            <p class="movie-card__year">${movie.year}</p>
        </div>
    `;

    card.addEventListener('click', () => {
        console.log("Abrir detalle de:", movie.title);
    });

    return card;
}