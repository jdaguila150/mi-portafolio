(() => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    const storedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
            themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
        }
    }

    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('portfolio-theme', nextTheme);
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    if (copyEmailBtn) {
        const defaultLabel = copyEmailBtn.textContent;
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.email || 'aguila.ortega.josue.daniel@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.textContent = '✓ Correo copiado';
                setTimeout(() => {
                    copyEmailBtn.textContent = defaultLabel;
                }, 2200);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );
        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add('is-visible'));
    }

    // Shared Lightbox for project technical stories
    const thumbnails = Array.from(document.querySelectorAll('.gallery-thumb'));
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (thumbnails.length && lightbox && lightboxImg && lightboxCaption) {
        let currentIndex = 0;

        function renderLightbox() {
            const target = thumbnails[currentIndex];
            lightboxImg.src = target.src;
            lightboxImg.alt = target.alt || 'Imagen del proyecto';
            lightboxCaption.textContent = target.alt || '';
        }

        function openLightbox(index) {
            currentIndex = index;
            renderLightbox();
            lightbox.classList.add('is-open');
        }

        function closeLightbox() {
            lightbox.classList.remove('is-open');
        }

        function stepLightbox(delta) {
            currentIndex = (currentIndex + delta + thumbnails.length) % thumbnails.length;
            renderLightbox();
        }

        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => openLightbox(index));
        });

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') stepLightbox(1);
            if (e.key === 'ArrowLeft') stepLightbox(-1);
        });
    }
})();
