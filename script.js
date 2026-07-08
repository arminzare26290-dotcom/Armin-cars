// ==========================
// Explore Button
// ==========================

const exploreBtn = document.getElementById("exploreBtn");
const carsSection = document.getElementById("cars");

if (exploreBtn && carsSection) {

    exploreBtn.addEventListener("click", function () {

        carsSection.scrollIntoView({
            behavior: "smooth"
        });

    });

}
// ==========================
// Buy Button
// ==========================
const buyBtn = document.getElementById("buyBtn");

if (buyBtn) {
    buyBtn.addEventListener("click", function () {
        alert("Thank you for your interest in the BMW M4 Competition! 🚗");
    });
}
// ==========================
// Search
// ==========================

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll("#carsContainer .box");

if (searchInput) {
    searchInput.addEventListener("input", function () {

        const value = searchInput.value.toLowerCase();

        cards.forEach(function(card) {

            const text = card.querySelector("h2").textContent.toLowerCase();
            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });
}
// ==========================
// Gallery
// ==========================

function changeImage(image) {
    

    const mainImage = document.getElementById("mainImage");

        if (!mainImage) return;

    mainImage.style.opacity = "0";

    setTimeout(function () {

        mainImage.src = image;
        mainImage.style.opacity = "1";

    }, 250);


}
// ==========================
// Hero Slider
// ==========================


const heroCars = [
    {
        title: "Bugatti Chiron",
        text: "Luxury • Performance • Speed",
        image: "bugatti.jpg"
    },
    {
        title: "BMW M4 Competition",
        text: "German Engineering • Precision",
        image: "bmw.jpg"
    },
    {
        title: "Mercedes C63 AMG",
        text: "Power • Comfort • AMG",
        image: "c63.jpg"
    }
];

let currentHero = 0;

const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");
const heroImage = document.getElementById("heroImage");

const nextHero = document.getElementById("nextHero");
const prevHero = document.getElementById("prevHero");

const dots = document.querySelectorAll(".dot");

let heroTimer;

function updateHero(){

    heroTitle.textContent = heroCars[currentHero].title;
    heroText.textContent = heroCars[currentHero].text;
    heroImage.src = heroCars[currentHero].image;

    dots.forEach(function(dot){
        dot.classList.remove("active");
    });

    dots[currentHero].classList.add("active");

}

function nextSlide(){

    currentHero++;

    if(currentHero >= heroCars.length){
        currentHero = 0;
    }

    updateHero();

}

function prevSlide(){

    currentHero--;

    if(currentHero < 0){
        currentHero = heroCars.length - 1;
    }

    updateHero();

}

function startHeroSlider(){

    heroTimer = setInterval(nextSlide,5000);

}

function stopHeroSlider(){

    clearInterval(heroTimer);

}

if(heroTitle){

    updateHero();

    startHeroSlider();

}

if(nextHero){

    nextHero.addEventListener("click",nextSlide);

}

if(prevHero){

    prevHero.addEventListener("click",prevSlide);

}

dots.forEach(function(dot){

    dot.addEventListener("click",function(){

        currentHero = Number(dot.dataset.index);

        updateHero();

    });

});

const hero = document.querySelector(".hero");

if(hero){

    hero.addEventListener("mouseenter",stopHeroSlider);

    hero.addEventListener("mouseleave",startHeroSlider);

}

// ==========================
// Dark Mode
// ==========================
const themeBtn = document.getElementById("themeBtn");

if(themeBtn){

    themeBtn.addEventListener("click",function(){

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){
            themeBtn.textContent="☀️";
        }else{
            themeBtn.textContent="🌙";
        }

    });

}
// ==========================
// Back To Top
// ==========================
const topBtn = document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll", function(){

        if(window.scrollY > 300){
            topBtn.style.display = "block";
        }else{
            topBtn.style.display = "none";
        }

    });

    topBtn.addEventListener("click", function(){

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}
// ==========================
// Lightbox
// ==========================
function openLightbox() {

    const mainImage = document.getElementById("mainImage");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!mainImage || !lightbox || !lightboxImage) return;

    lightboxImage.src = mainImage.src;
    lightbox.style.display = "flex";
}

function closeLightbox() {

    const lightbox = document.getElementById("lightbox");

    if (!lightbox) return;

    lightbox.style.display = "none";
}
const lightbox = document.getElementById("lightbox");

if (lightbox) {

    lightbox.addEventListener("click", function (e) {

        if (e.target === lightbox) {
            closeLightbox();
        }

    });

}
// ==========================
// Mobile Menu
// ==========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn && navLinks){

    menuBtn.addEventListener("click",function(){

        navLinks.classList.toggle("active");

    });


}
// ==========================
// Scroll Animation
// ==========================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

hiddenElements.forEach(function(el){

    observer.observe(el);

});
dots.forEach(function(dot){

    dot.addEventListener("click", function(){

        currentHero = Number(dot.dataset.index);

        updateHero();

    });

});
// ==========================
// Contact Form
// ==========================

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("✅ Your message has been sent successfully!");

        contactForm.reset();

    });

}
window.addEventListener("load", function(){

    setTimeout(function(){

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";
loader.style.transform = "scale(1.08)";
        setTimeout(function(){

            loader.style.display = "none";

        },800);

    },2000);

});