/* ===========================================
    1. CONFIGURATION & CONSTANTS
=========================================== */
const WEDDING_DATE = new Date(2026, 11, 27, 13, 0, 0);
const TARGET_WEDDING_TIME = WEDDING_DATE.getTime();

/* ===========================================
    2. DOM LOADED INITIALIZATION
=========================================== */
document.addEventListener("DOMContentLoaded", () => {
    
    // --- A. ENVELOPE & AUDIO SETUP ---
    const envelope = document.getElementById("envelope");
    const invitationButton = document.querySelector(".btn");
    const bgMusic = document.getElementById('bg-music');
    const musicContainer = document.getElementById('music-player-container');
    const vinylDisc = document.getElementById('vinyl-disc');
    let opened = false;

    if (envelope && invitationButton) {
        invitationButton.style.pointerEvents = "none";
        invitationButton.style.opacity = "0";
        invitationButton.style.transition = "opacity 1s ease-in-out";

        function handleEnvelopeOpen(e) {
            if (opened) return;
            if (e.type === 'touchend') e.preventDefault();

            opened = true;
            envelope.classList.add("open");

            if (bgMusic) {
                bgMusic.play().catch(error => console.log("Audio play blocked:", error));
                musicContainer?.classList.add('playing');
            }

            setTimeout(() => {
                invitationButton.style.pointerEvents = "auto";
                invitationButton.style.opacity = "1";
            }, 7000); 
        }

        envelope.addEventListener("click", handleEnvelopeOpen);
        envelope.addEventListener("touchend", handleEnvelopeOpen, { passive: false });

        invitationButton.addEventListener("mouseenter", () => invitationButton.style.transform = "translateY(-3px)");
        invitationButton.addEventListener("mouseleave", () => invitationButton.style.transform = "translateY(0)");

        invitationButton.addEventListener("click", (e) => {
            e.preventDefault(); 
            if (bgMusic) bgMusic.play().catch(() => {});
            document.body.classList.add("fade-out");
            setTimeout(() => window.location.href = invitationButton.getAttribute("href"), 600);
        });
    }

    if (vinylDisc && bgMusic) {
        vinylDisc.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicContainer?.classList.add('playing');
            } else {
                bgMusic.pause();
                musicContainer?.classList.remove('playing');
            }
        });
    }

    // --- B. DYNAMIC NAVBAR LOADER & DRAWER ---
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
                
                // Trigger translation after navbar is injected
                if (typeof applyGlobalTranslations === "function") {
                    applyGlobalTranslations();
                }
            })
            .catch(err => console.error("Error loading navbar:", err));
    } else {
        initDrawerEvents();
        initNavbarScroll();
        highlightActivePage();
        
        // Trigger translation on pages without a navbar placeholder
        if (typeof applyGlobalTranslations === "function") {
            applyGlobalTranslations();
        }
    }

    // --- C. DYNAMIC COUNTDOWN TIMER ---
    function updateCountdown() {
        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

        const timeDifference = TARGET_WEDDING_TIME - Date.now();

        if (timeDifference <= 0) {
            daysEl.textContent = "000";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            clearInterval(timerInterval);
            return;
        }

        const totalSeconds = Math.floor(timeDifference / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        
        daysEl.textContent = String(Math.floor(totalHours / 24)).padStart(3, "0");
        hoursEl.textContent = String(totalHours % 24).padStart(2, "0");
        minutesEl.textContent = String(totalMinutes % 60).padStart(2, "0");
        secondsEl.textContent = String(totalSeconds % 60).padStart(2, "0");
    }

    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);

    // --- D. HERO SCROLL REVEAL BUTTON ---
    const scrollBtn = document.getElementById("scrollBtn");
    const mainContent = document.getElementById("mainContent");

    if (scrollBtn && mainContent) {
        scrollBtn.addEventListener("click", () => {
            mainContent.classList.remove("content-hidden");
            document.querySelector(".navbar")?.classList.remove("transparent");
            document.querySelector(".navbar")?.classList.add("scrolled");
            mainContent.scrollIntoView({ behavior: "smooth" });
        });
    }

    // --- E. CAROUSEL INITIALIZATION ---
    document.querySelectorAll('.civil-slider-wrapper').forEach(wrapper => {
        const carousel = wrapper.querySelector('.civil-inner-carousel');
        const prevBtn = wrapper.querySelector('.prev-btn');
        const nextBtn = wrapper.querySelector('.next-btn');
        
        if (!carousel) return;
        
        const updateArrows = () => {
            const tolerance = 5;
            prevBtn?.classList.toggle('hidden', carousel.scrollLeft <= tolerance);
            nextBtn?.classList.toggle('hidden', carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - tolerance);
        };

        updateArrows();
        carousel.addEventListener('scroll', updateArrows);
        
        prevBtn?.addEventListener('click', () => carousel.scrollBy({ left: -carousel.clientWidth, behavior: 'smooth' }));
        nextBtn?.addEventListener('click', () => carousel.scrollBy({ left: carousel.clientWidth, behavior: 'smooth' }));
    });

    // --- F. GLOBAL CLICK FALLBACK FOR AUDIO ---
    document.body.addEventListener('click', function playAudioOnce() {
        if (bgMusic && bgMusic.paused && vinylDisc) {
            bgMusic.play().then(() => {
                musicContainer?.classList.add('playing');
                document.body.removeEventListener('click', playAudioOnce);
            }).catch(() => {});
        }
    }, { once: true });
});

/* ===========================================
    3. HELPER FUNCTIONS
=========================================== */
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