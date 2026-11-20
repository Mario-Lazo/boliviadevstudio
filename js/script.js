// El sitio es solo en español. Se borra la preferencia de idioma que
// guardaba el antiguo selector ES/EN para que no quede ningún rastro.
document.documentElement.lang = 'es';
try {
    localStorage.removeItem('lang');
} catch (e) { }

// Footer Year
document.querySelectorAll('.footer-year').forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Mobile Menu Logic
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    const setMenu = (open) => {
        menuToggle.setAttribute('aria-expanded', String(open));
        navLinks.classList.toggle('is-open', open);
    };

    menuToggle.addEventListener('click', () => {
        setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
            setMenu(false);
            menuToggle.focus();
        }
    });
}

// Product Image Gallery (se cambia al elegir una miniatura)
document.querySelectorAll('.gallery').forEach(gallery => {
    const mainImg = gallery.querySelector('.gallery-main img');
    const thumbs = gallery.querySelectorAll('.gallery-thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const img = thumb.querySelector('img');
            mainImg.src = img.src;
            mainImg.alt = img.alt;
            thumbs.forEach(t => t.removeAttribute('aria-current'));
            thumb.setAttribute('aria-current', 'true');
        });
    });
});
