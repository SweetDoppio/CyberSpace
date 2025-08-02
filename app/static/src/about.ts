document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('h1') as NodeListOf <HTMLElement>;
    elements.forEach(element  => {
        element.classList.add('about-us-text');
    });
});