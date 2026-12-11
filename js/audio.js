/* ===========================================
    1. AUDIO & LANDING PAGE MODULE
=========================================== */
document.addEventListener("DOMContentLoaded", () => {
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

    // Global click fallback for audio
    document.body.addEventListener('click', function playAudioOnce() {
        if (bgMusic && bgMusic.paused && vinylDisc) {
            bgMusic.play().then(() => {
                musicContainer?.classList.add('playing');
                document.body.removeEventListener('click', playAudioOnce);
            }).catch(() => {});
        }
    }, { once: true });
});
