
/* =====================================
   XCYL MYRRH - PORTFOLIO INTERACTIONS
===================================== */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// PORTFOLIO FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Filter projects

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetID = this.getAttribute("href");

        const target = document.querySelector(targetID);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// CONSOLE MESSAGE

console.log(
    "Welcome to Xcyl Myrrh's Creative Portfolio!"
);
