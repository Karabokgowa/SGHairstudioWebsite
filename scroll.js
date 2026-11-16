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
