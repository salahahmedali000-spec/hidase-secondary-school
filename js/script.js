document.addEventListener("DOMContentLoaded", () => {
    setupMobileNavigation();
    setActiveNavigationLink();
    setupRevealAnimations();
});

function setupMobileNavigation() {
    const header = document.querySelector("header");
    const navigation = document.querySelector("header nav");

    if (!header || !navigation) {
        return;
    }

    navigation.id = navigation.id || "primary-navigation";

    let menuButton = document.querySelector(".menu-toggle");

    if (!menuButton) {
        menuButton = document.createElement("button");
        menuButton.className = "menu-toggle";
        header.insertBefore(menuButton, navigation);
    }

    menuButton.type = "button";
    menuButton.setAttribute("aria-controls", navigation.id);
    menuButton.setAttribute("aria-expanded", "false");

    function updateMenuButton(isOpen) {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        menuButton.innerHTML = isOpen ? "&times;" : "&#9776;";
    }

    function closeMenu() {
        navigation.classList.remove("open");
        updateMenuButton(false);
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        updateMenuButton(isOpen);
    });

    const navigationLinks = navigation.querySelectorAll("a");
    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navigation.classList.contains("open")) {
            closeMenu();
            menuButton.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (!header.contains(event.target) && navigation.classList.contains("open")) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

    updateMenuButton(false);
}

function setActiveNavigationLink() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("nav a").forEach((link) => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
}

function setupRevealAnimations() {
    const revealTargets = document.querySelectorAll(
        ".welcome, .home-highlights, .about-content, .academic-card, " +
        ".teacher-card, .news-card, .contact-item"
    );

    if (revealTargets.length === 0) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        revealTargets.forEach((element) => {
            element.classList.add("visible");
        });
        return;
    }

    revealTargets.forEach((element) => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, revealObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealTargets.forEach((element) => {
        observer.observe(element);
    });
}
