// =========================
// MOBILE NAVIGATION
// =========================

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {

  menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("is-open");

    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  // Close menu after clicking a navigation link

  nav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      nav.classList.remove("is-open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute(
        "aria-label",
        "Open navigation"
      );

    });

  });

}


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealItems = document.querySelectorAll(
  ".section-kicker, .section-heading, .service-card, .client-group, .work-feature, .project-card, .toolkit-image"
);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(

    (entries, currentObserver) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          currentObserver.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12
    }

  );

  revealItems.forEach((item) => {

    item.classList.add("reveal");

    observer.observe(item);

  });

}
