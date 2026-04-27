export const renderContact = () => {
    const overlay = document.createElement('div');
    overlay.className = 'contact-overlay';
    overlay.innerHTML = `
        <div class="contact-modal">
            <button class="contact-modal__close" aria-label="Cerrar">✕</button>
            <div class="contact-header">
                <h2>Contacto</h2>
                <p class="contact-subtitle">Encontranos en nuestra oficina</p>
            </div>
            <div class="contact-body">
                <div id="contact-map"></div>
                <div class="contact-info">
                    <div class="contact-info__item">
                        <span class="material-icons">groups</span>
                        <div>
                            <strong>Equipo de Desarrollo</strong>
                            <p>Alejandro Cruz | Carlos Franco</p>
                        </div>
                    </div>
                    <div class="contact-info__item">
                        <span class="material-icons">location_on</span>
                        <div>
                            <strong>Ubicación</strong>
                            <p>La Plata, Buenos Aires, Argentina</p>
                        </div>
                    </div>
                    <div class="contact-info__item">
                        <span class="material-icons">email</span>
                        <div>
                            <strong>Email</strong>
                            <p>dev@cfmoviequest.com</p>
                        </div>
                    </div>
                    <div class="contact-info__item">
                        <span class="material-icons">schedule</span>
                        <div>
                            <strong>Horario</strong>
                            <p>Lunes a Viernes, 9:00 – 18:00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;


    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-open'));

    // Cerrar
    const close = () => {
        overlay.classList.remove('is-open');
        setTimeout(() => overlay.remove(), 280);
    };
    overlay.querySelector('.contact-modal__close').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function escClose(e) {
        if (e.key === 'Escape') { close(); document.removeEventListener('keydown', escClose); }
    });

    // Inicializar Leaflet después de que el DOM esté listo
    setTimeout(() => {
        if (typeof L === 'undefined') {
            console.warn('Leaflet no cargado');
            return;
        }
        const map = L.map('contact-map').setView([-34.9215, -57.9536], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        }).addTo(map);
        L.marker([-34.9215, -57.9536])
            .addTo(map)
            .bindPopup('<strong>CF Movie Quest</strong><br>La Plata, Buenos Aires')
            .openPopup();
    }, 100);
};
