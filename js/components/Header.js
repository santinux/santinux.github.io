export const Header = () => {
    const header = document.createElement('header');
    header.innerHTML = `
        <h1><a href="">Santino Fuentes</a></h1>
        <button class="hamburger" aria-label="Menu" aria-expanded="false" data-action="toggle-menu">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <nav>
            <ul>
                <li><a href="">Artículos</a></li>
                <li><a href="">Guías</a></li>
                <li><a href="">Proyectos</a></li>
                <li><a href="#" data-action="load-page" data-page="notas/nota-test">Notas</a></li>
                <li><a href="">Perfil</a></li>
            </ul>
        </nav>
        <p class="theme-toggle">Tema</p>
    `;
    return header;
}
