document.addEventListener('DOMContentLoaded', () => {
    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Close nav on link click (mobile)
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // Fade-in observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Active nav link
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(a => {
        if (a.getAttribute('href') && currentPath.includes(a.getAttribute('href'))) {
            a.classList.add('active');
        }
    });

    // ===== PAGE INDICATOR DOTS =====
    const pageDots = document.querySelectorAll('.page-dot');
    pageDots.forEach(dot => {
        dot.addEventListener('click', () => {
            // Navigation handled by onclick attribute in HTML
            // Just update visual state
            pageDots.forEach(d => {
                d.classList.remove('active');
                d.setAttribute('aria-selected', 'false');
            });
            dot.classList.add('active');
            dot.setAttribute('aria-selected', 'true');
        });
    });

    // ===== KEYBOARD NAVIGATION =====
    const prevLink = document.querySelector('.page-nav-link.prev');
    const nextLink = document.querySelector('.page-nav-link.next');

    document.addEventListener('keydown', (e) => {
        // Only trigger if not typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

        if (e.key === 'ArrowLeft' && prevLink && !prevLink.hasAttribute('aria-disabled')) {
            e.preventDefault();
            window.location.href = prevLink.href || prevLink.getAttribute('href');
        } else if (e.key === 'ArrowRight' && nextLink && !nextLink.hasAttribute('aria-disabled')) {
            e.preventDefault();
            window.location.href = nextLink.href || nextLink.getAttribute('href');
        }
    });

    // ===== PAGE TRANSITION EFFECT =====
    // Add subtle fade-out on nav clicks for smoother transitions
    document.querySelectorAll('.page-nav-link:not([aria-disabled])').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            document.body.style.transition = 'opacity 0.2s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        });
    });

    // Also add transition to eixo-card links on index
    document.querySelectorAll('.eixo-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const href = card.getAttribute('href');
            document.body.style.transition = 'opacity 0.2s ease';
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        });
    });

    // Fade-in on page load
    document.body.style.opacity = '0';
    requestAnimationFrame(() => {
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
    });
});
