import { Header } from './components/Header.js';
import { Main } from './components/Main.js';
import { Footer } from './components/Footer.js';

document.addEventListener('DOMContentLoaded', async () => {
    const app = document.querySelector('#root');
    app.appendChild(Header());
    app.appendChild(Main());
    app.appendChild(Footer());
});

/**
 * Mapa de acciones
 */
const actions = {
    'toggle-menu': (actionElement) => {
        const header = actionElement.closest('header');
        if (header) {
            const nav = header.querySelector('nav');
            const hamburger = header.querySelector('.hamburger');
            nav.classList.toggle('active');
            hamburger.classList.toggle('active');
        }
    },
    'close-menu': () => {
        const nav = document.querySelector('header nav');
        const hamburger = document.querySelector('header .hamburger');
        nav.classList.remove('active');
        hamburger.classList.remove('active');
    },
    'load-page': async (actionElement) => {
        const page = actionElement.dataset.page;
        const res = await fetch(`/pages/${page}.html`);
        const main = document.querySelector('main');
        main.innerHTML = res.ok ? await res.text() : '<p>Página no encontrada.</p>';
    },
    'toggle-theme': (actionElement) => {}
};

/**
 * Event listener global
 */
document.addEventListener('click', (event) => {
    const actionElement = event.target.closest('[data-action]');
    if (actionElement) {
        const handler = actions[actionElement.dataset.action];
        if (handler) handler(actionElement, event);
    }

    // Cerrar menú si el click fue fuera del header
    if (!event.target.closest('header')) {
        const nav = document.querySelector('header nav');
        if (nav?.classList.contains('active')) {
            actions['close-menu']();
        }
    }
});
