document.addEventListener("DOMContentLoaded", () => {
    setupMobileNavigation();
    setActiveNavigationLink();
    setupRevealAnimations();
});

function setupMobileNavigation() {
    const header = document.querySelector(".site-header");
    const navigation = document.querySelector(".site-header nav");
    const menuButton = document.querySelector(".menu-toggle");

    if (!header || !navigation || !menuButton) {
        return;
    }

    if (!navigation.id) {
        navigation.id = "primary-navigation";
    }

    menuButton.setAttribute("aria-controls", navigation.id);
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");

    function updateMenuButton(isOpen) {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    function closeMenu() {
        navigation.classList.remove("open");
        updateMenuButton(false);
    }

    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        updateMenuButton(isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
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
}

function setActiveNavigationLink() {
    let currentPage = window.location.pathname.split("/").pop();

    if (!currentPage || !currentPage.includes(".")) {
        currentPage = "index.html";
    }

    document.querySelectorAll(".site-header nav a").forEach((link) => {
        const href = link.getAttribute("href");

        if (!href) {
            return;
        }

        const linkPage = href.split("/").pop().split("#")[0];

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
}

function setupRevealAnimations() {
    const revealTargets = document.querySelectorAll(
        ".welcome, .home-highlights, .highlight-card, .about-item, .about-content, " +
        ".academic-card, .teacher-card, .news-card, .contact-item, .section-heading"
    );

    if (revealTargets.length === 0) {
        return;
    }

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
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
