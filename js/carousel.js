/* ===========================================
    4. CAROUSEL MODULE (Civil Wedding)
=========================================== */
document.addEventListener("DOMContentLoaded", () => {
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
});
