/* ===========================================
    2. NAVBAR & DRAWER MODULE
=========================================== */
document.addEventListener("DOMContentLoaded", () => {
    const placeholder = document.getElementById("navbar-placeholder");
    if (placeholder) {
        fetch("navbar.html")
            .then(res => {
                if (!res.ok) throw new Error("Failed to load navbar.");
                return res.text();
            })
            .then(html => {
                placeholder.innerHTML = html;
                initDrawerEvents();
                initNavbarScroll();
                highlightActivePage();

                if (typeof applyGlobalTranslations === "function") {
                    applyGlobalTranslations();
                }
            })
            .catch(err => console.error("Error loading navbar:", err));
    } else {
        initDrawerEvents();
        initNavbarScroll();
        highlightActivePage();

        if (typeof applyGlobalTranslations === "function") {
            applyGlobalTranslations();
        }
    }
});

function initNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    const mainContent = document.getElementById("mainContent");
    if (!navbar) return;

    function updateNavbarStyle() {
        const isContentRevealed = mainContent && !mainContent.classList.contains("content-hidden");
        if (window.scrollY > 50 || isContentRevealed) {
            navbar.classList.remove("transparent");
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.add("transparent");
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateNavbarStyle);
    updateNavbarStyle();
}

function initDrawerEvents() {
    const hamburgerBtn = document.querySelector(".hamburger") || document.getElementById("hamburger-btn") || document.getElementById("navToggle");
    const hamburgerIcon = hamburgerBtn?.querySelector("i");
    const closeBtn = document.querySelector(".close-btn") || document.getElementById("close-btn") || document.getElementById("closeNav");
    const sideDrawer = document.querySelector(".side-drawer") || document.getElementById("side-drawer") || document.getElementById("navMenu");
    const navOverlay = document.querySelector(".nav-overlay") || document.getElementById("nav-overlay") || document.getElementById("menuBackdrop");
    const menuLinks = document.querySelectorAll(".menu-link, .drawer-links a, .nav-links a");
    const mainContent = document.getElementById("mainContent");

    const openDrawer = () => {
        sideDrawer?.classList.add("active");
        navOverlay?.classList.add("active");
        if(hamburgerIcon) {
            hamburgerIcon.classList.remove("fa-bars");
            hamburgerIcon.classList.add("fa-xmark");
        }
    };

    const closeDrawer = () => {
        sideDrawer?.classList.remove("active");
        navOverlay?.classList.remove("active");
        if(hamburgerIcon) {
            hamburgerIcon.classList.remove("fa-xmark");
            hamburgerIcon.classList.add("fa-bars");
        }
    };

    hamburgerBtn?.addEventListener("click", () => {
        if (sideDrawer?.classList.contains("active")) {
            closeDrawer();
        } else {
            openDrawer();
        }
    });

    closeBtn?.addEventListener("click", closeDrawer);
    navOverlay?.addEventListener("click", closeDrawer);

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeDrawer();
            if (mainContent?.classList.contains("content-hidden")) {
                mainContent.classList.remove("content-hidden");
                document.querySelector(".navbar")?.classList.remove("transparent");
                document.querySelector(".navbar")?.classList.add("scrolled");
            }
        });
    });
}

function highlightActivePage() {
    try {
        const currentPath = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".drawer-links a, .nav-links a").forEach(link => {
            if (link.getAttribute("href") === currentPath) {
                link.classList.add("active");
            }
        });
    } catch (err) {
        console.log("Navbar link highlight error:", err);
    }
}
