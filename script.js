
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU WHEN A LINK IS CLICKED
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Elements that reveal when scrolling
    const revealElements = document.querySelectorAll(`
        .section-heading,
        .contact-section > *,
        footer
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    // Individual cards with staggered animation
    const cardElements = document.querySelectorAll(`
        .service-card,
        .client-card,
        .tool-category,
        .work-card
    `);

    cardElements.forEach(element => {
        element.classList.add("reveal-item");
    });

    // Intersection Observer
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const element = entry.target;

                // Stagger cards within their parent grid
                if (element.classList.contains("reveal-item")) {

                    const siblings = Array.from(
                        element.parentElement.children
                    );

                    const index = siblings.indexOf(element);

                    element.style.transitionDelay =
                        `${(index % 4) * 100}ms`;
                }

                element.classList.add("active");

                // Stop observing after animation
                observer.unobserve(element);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll(".reveal, .reveal-item")
        .forEach(element => observer.observe(element));

});
