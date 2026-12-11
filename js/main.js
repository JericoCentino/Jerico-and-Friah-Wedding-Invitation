/* ===========================================
    5. MAIN / PAGE INTERACTION MODULE
=========================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Hero scroll reveal button logic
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
});
