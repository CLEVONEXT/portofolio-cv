// =========================
// ACTIVE NAVBAR
// =========================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    if(link.href === window.location.href){
        link.classList.add("active");
    }

});

// =========================
// SCROLL ANIMATION
// =========================

const cards = document.querySelectorAll(
    ".about-card, .portfolio-card, .contact-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {
    observer.observe(card);
});

// =========================
// TYPING EFFECT HOME
// =========================

const heroText = document.querySelector(".hero h1");

if(heroText){

    const text = "CLEVONEXT";

    let index = 0;

    heroText.innerHTML = "";

    function typing(){

        if(index < text.length){

            heroText.innerHTML += text.charAt(index);

            index++;

            setTimeout(typing, 150);

        }

    }

    typing();

}

// =========================
// SMOOTH HOVER EFFECT
// =========================

const allCards = document.querySelectorAll(
    ".about-card, .portfolio-card, .contact-card"
);

allCards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// =========================
// MOBILE MENU EFFECT
// =========================

const sidebar = document.querySelector(".sidebar-nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 20){

        sidebar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.2)";

    }else{

        sidebar.style.boxShadow = "none";

    }

});