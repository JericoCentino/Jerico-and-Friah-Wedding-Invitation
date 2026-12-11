/* ===========================================
    3. COUNTDOWN TIMER MODULE
=========================================== */
const WEDDING_DATE = new Date(2026, 11, 27, 13, 0, 0);
const TARGET_WEDDING_TIME = WEDDING_DATE.getTime();

document.addEventListener("DOMContentLoaded", () => {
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
});
