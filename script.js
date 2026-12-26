
// HAMBURGER MENU

const menuToggle = document.querySelector('.menu-toggle input');
const nav = document.querySelector('nav ul');


menuToggle.addEventListener('click' ,function(){
    nav.classList.toggle('slide');
});

// HAMBURGER MENU END

// BACK TO TOP

const backToTopButton = document.querySelector('.bottom-top');
const projectSection = document.querySelector('#projectid');

window.addEventListener('scroll', function () {
    const projectTop = projectSection.getBoundingClientRect().top;
    
    if (projectTop <= 1055) {
        backToTopButton.classList.add('show');
    } 
    else {
        backToTopButton.classList.remove('show');
    }
});



// BACK TO TOP END

// ACHIEVEMENT

const viewLinkButtons = document.querySelectorAll('#achievementid .view-link');
const closeButtons = document.querySelectorAll('.close');
const overlays = document.querySelectorAll('.overlay');

viewLinkButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
        e.preventDefault();
    overlays[index].classList.add('active');
    
    });
});

closeButtons.forEach(function(button, index) {
    button.addEventListener('click', function() {
        e.preventDefault();
        overlays[index].classList.remove('active');
    });
});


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

// ACHIEVEMENT END