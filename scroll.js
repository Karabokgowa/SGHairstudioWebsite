const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    },
    {
        threshold: 0.15,
    },
);

const hiddenElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-zoom',
);

hiddenElements.forEach((element) => {
    observer.observe(element);
});
const navbar = document.querySelector('.navbar');
const toggle = document.querySelector('.menu-toggle');

toggle.addEventListener('click', () => {
    const open = navbar.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
});

// Close the menu after tapping a link
navbar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navbar.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    });
});
