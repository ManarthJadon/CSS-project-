document.addEventListener('DOMContentLoaded', () => {
    // Add simple hover effect scale enhancement (handled by CSS, but we can add logging for interactivity check)
    const images = document.querySelectorAll('.oldImg');

    images.forEach(img => {
        img.addEventListener('mouseenter', () => {
            console.log(`Viewing image: ${img.alt}`);
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
