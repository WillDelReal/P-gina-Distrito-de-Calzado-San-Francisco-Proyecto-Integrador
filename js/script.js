/* ==========================
SLIDER HERO
========================== */

const slider = document.querySelector(".slider");

let currentSlide = 0;

function changeSlide(){

    currentSlide++;

    if(currentSlide > 1){
        currentSlide = 0;
    }

    slider.style.transform =
    `translateX(-${currentSlide * 100}vw)`;
}

setInterval(changeSlide, 5000);


/* ==========================
SCROLL REVEAL
========================== */

const reveals = document.querySelectorAll(
".reveal, .reveal-left, .reveal-right"
);

function revealElements(){

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;

        if(top < trigger){

            item.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();

const slides = document.querySelectorAll('.video-slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let current = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);
});

prevBtn.addEventListener('click', () => {
    current--;

    if (current < 0) {
        current = slides.length - 1;
    }

    showSlide(current);
});

const actores = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }

    });

}, {
    threshold: 0.2
});

actores.forEach(actor => {
    observer.observe(actor);
});

document
    .getElementById('contactForm')
    .addEventListener('submit', function(e){

        e.preventDefault();

        alert('Mensaje enviado correctamente.');

        this.reset();

});

const gear = document.querySelector(".maintenance-icon i");

setInterval(() => {
    gear.style.animationPlayState = "paused";

    setTimeout(() => {
        gear.style.animationPlayState = "running";
    }, 1200);

}, 8000);