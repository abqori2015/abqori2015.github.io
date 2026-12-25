
// HAMBURGER MENU

const menuToggle = document.querySelector('.menu-toggle input');
const nav = document.querySelector('nav ul');


menuToggle.addEventListener('click' ,function(){
    nav.classList.toggle('slide');
});

// HAMBURGER MENU END

const viewLinkButtons = document.querySelectorAll('#achievementid .view-link');
const closeButtons = document.querySelectorAll('.close');
const overlays = document.querySelectorAll('.overlay');

// viewLinkButtons.addEventListener('click', function() {
//     overlays.style.opacity = '1';
//     overlays.style.visibility = 'visible';
//     overlays.style.pointerEvents = 'auto';
// });

viewLinkButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
    overlays[index].classList.add('active');
    });
});

closeButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
        overlays[index].classList.remove('active');
    });
});


// close.forEach(function(button, index) {
//     button.addEventListener('click', function() {
//     overlay.style.opacity = '0';
//     overlay.style.visibility = 'hidden';
//     overlay.style.pointerEvents = 'none';
//     });
// });


const navigationButtons = document.querySelectorAll('.next, .prev');

navigationButtons.forEach(function(button) {
    button.addEventListener('click', function(event) {
        event.preventDefault();

        const currentOverlay = button.closest('.overlay');
        const targetId = button.getAttribute('href');
        const targetOverlay = document.querySelector(targetId);

        currentOverlay.classList.remove('active');
        targetOverlay.classList.add('active');
    });
});