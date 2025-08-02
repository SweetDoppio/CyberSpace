"use strict";
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('base-header-container'); //type-casting as formELemet
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scroll-state');
        }
        else {
            navbar.classList.remove('scroll-state');
        }
    });
});
setTimeout(() => {
    const flashMessage = document.querySelector('.warning_message_container');
    if (flashMessage) {
        flashMessage.style.display = 'none';
    }
    ;
}, 4000);
