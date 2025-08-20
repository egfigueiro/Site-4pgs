document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.backgroundColor = '#e0e0e0';
        });

        section.addEventListener('mouseleave', () => {
            section.style.backgroundColor = '#fff';
        });
    });
});