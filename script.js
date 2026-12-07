
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");

menuBtn.addEventListener("click", function() {
    navigation.classList.toggle("show");

    if (navigation.classList.contains("show")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = navigation.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

// PORTFOLIO FILTER

const filterButtons = document.querySelectorAll(".filter");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.getAttribute("data-filter");

        workCards.forEach(function(card) {
            const category = card.getAttribute("data-category");

            if (selectedCategory === "all" || category === selectedCategory) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});
