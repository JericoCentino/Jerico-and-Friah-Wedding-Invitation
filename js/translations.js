/* ===========================================
    CENTRAL TRANSLATIONS DICTIONARY
=========================================== */
const siteTranslations = {
    bg: {
        // --- Landing Page ---
        "txt-click": "Щракнете, за да отворите...",
        "txt-wedding-title": "НИЕ СКЛЮЧВАМЕ БРАК",
        "txt-forever": "вечността започва скоро",
        "txt-days": "Дни",
        "txt-hours": "Часа",
        "txt-minutes": "Минути",
        "txt-seconds": "Секунди",
        "welcome-message": "Изключително благодарни сме, че сте в живота ни. Благодарим ви, че сте жизненоважна част от нашия път и че споделяте този специален момент с нас.",
        "btn-view-invite": "Вижте поканата",

        // --- FAQ Page ---
        "faq-title": "Често задавани въпроси",
        "faq-q1": "Кога трябва да пристигна?",
        "faq-a1": "За да сме сигурни, че всички ще бъдат удобно настанени преди началото на церемонията, моля, пристигнете в енорията <strong>Our Lady of the Assumption Parish Church</strong> до <strong>12:30 ч.</strong> Нашата програма ще започне точно в <strong>13:00 ч.</strong> За приема в <strong>La Madre Boutique Resort</strong> коктейлният час/вратите ще отворят в 16:00 ч.",
        "faq-q2": "Кога е крайният срок за RSVP?",
        "faq-a2": "Моля, уведомете ни дали можете да присъствате, като изпратите отговора си чрез нашия раздел RSVP до <strong>27 октомври 2026 г.</strong> Това ни помага да финализираме броя на местата и кетъринга навреме!",
        "faq-q3": "Мога ли да доведа придружител (plus one)?",
        "faq-a3": "Поради строгите ограничения за капацитета на мястото, можем да посрещнем само конкретните гости, посочени в поканата ви. Ако поканата ви е адресирана до вас „и гост“, напълно сте добре дошли да доведете придружител! В противен случай с нетърпение очакваме да празнуваме с вас.",
        "faq-q4": "Позволени ли са деца?",
        "faq-a4": "За да позволим на всички наши гости — включително на родителите — нощ на почивка и праззненство, решихме нашият сватбен ден да бъде събитие само за възрастни. Обичаме вашите малчугани, но се надяваме да използвате това като възможност да се насладите на една забавна вечер!",
        "faq-q5": "Бележка относно подаръците:",
        "faq-a5": "Вашето присъствие на нашия специален ден е най-големият подарък, който можем да поискате! Въпреки това, ако желаете да ни почетете с подарък, паричен принос към нашия бъдещ дом и нови начала заедно би бил дълбоко оценен.",
        "faq-closing": "\"Знаем, че някои от тези уговорки изискват допълнително планиране от страна на нашите близки, особено на родителите. Моля, знайте, че всяко решение беше взето, за да се гарантира безпроблемно и красиво тържество за всички. Дълбоко оценяваме вашата любов, уважение и разбиране, докато се подготвяме за нашия сватбен ден!\""
    },
    en: {
        // --- Landing Page ---
        "txt-click": "CLICK TO OPEN...",
        "txt-wedding-title": "WE'RE GETTING MARRIED",
        "txt-forever": "forever starts soon",
        "txt-days": "DAYS",
        "txt-hours": "HOURS",
        "txt-minutes": "MINUTES",
        "txt-seconds": "SECONDS",
        "welcome-message": "WE ARE SO GRATEFUL TO HAVE YOU IN OUR LIVES. THANK YOU FOR BEING A VITAL PART OF OUR JOURNEY AND FOR SHARING THIS SPECIAL MOMENT WITH US.",
        "btn-view-invite": "View Invitation",

        // --- FAQ Page ---
        "faq-title": "Frequently Asked Question",
        "faq-q1": "What time should I arrive?",
        "faq-a1": "To ensure everyone is comfortably seated before the ceremony begins, please arrive at <strong>Our Lady of the Assumption Parish Church</strong> by <strong>12:30 PM</strong>. Our program will start promptly at <strong>1:00 PM</strong>. For the reception at <strong>La Madre Boutique Resort</strong>, cocktail hour/doors will open at 4:00 PM.",
        "faq-q2": "When is the RSVP deadline?",
        "faq-a2": "Please let us know if you can make it by submitting your response through our RSVP tab by <strong>October 27, 2026</strong>. This helps us finalize our seating and catering counts with our venues on time!",
        "faq-q3": "Can I bring a plus one?",
        "faq-a3": "Due to strict venue capacity limits, we can only accommodate the specific guests listed on your invitation. If your invitation is addressed to you \"and Guest,\" you are absolutely welcome to bring a plus one! Otherwise, we look forward to celebrating with you individually.",
        "faq-q4": "Are children allowed?",
        "faq-a4": "To allow all of our guests—including parents—a night of relaxation and celebration, we have chosen for our wedding day to be an adults-only occasion. We love your little ones, but we hope you can use this as an opportunity to enjoy a fun night off!",
        "faq-q5": "A note on gifts:",
        "faq-a5": "Your presence on our special day is the greatest gift we could ask for! However, if you would like to honor us with a gift, a monetary contribution toward our future home and new beginnings together would be deeply appreciated.",
        "faq-closing": "\"We know some of these arrangements require extra planning from our loved ones, especially parents. Please know that every decision was made to ensure a seamless and beautiful celebration for everyone. We deeply appreciate your love, respect, and understanding as we prepare for our wedding day!\""
    }
};

// Global function any page can call to apply translations automatically
function applyGlobalTranslations() {
    const userLang = navigator.language || navigator.userLanguage || "en";
    const langKey = Object.keys(siteTranslations).find(key => userLang.startsWith(key)) || "en";
    const t = siteTranslations[langKey];

    if (!t) return;

    // Loop through all elements and use innerHTML to preserve bold/formatting tags
    for (const [id, text] of Object.entries(t)) {
        const el = document.getElementById(id) || document.querySelector(`[data-i18n="${id}"]`);
        if (el) {
            el.innerHTML = text;
        }
    }

    // Special fallback for the landing page button class if needed
    const invitationButton = document.querySelector(".btn");
    if (invitationButton && t["btn-view-invite"]) {
        invitationButton.textContent = t["btn-view-invite"];
    }
}

// Auto-run when any page loads
document.addEventListener("DOMContentLoaded", applyGlobalTranslations);