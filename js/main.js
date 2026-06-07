const EXPIRED_TITLE = "Oops... Too Late...";
const EXPIRED_DURATION_MS = 15000;

document.querySelectorAll(".popup").forEach((popup) => {
    const button = popup.querySelector(".button--secondary-s");

    button?.addEventListener("click", () => {
        popup.classList.add("popup--hidden");
        setTimeout(() => {
            popup.classList.remove("popup--hidden");
        }, EXPIRED_DURATION_MS);
    });
});

document.querySelectorAll(".content-card").forEach((card) => {
    const button = card.querySelector(".content-card__button");
    const title = card.querySelector(".content-card__title");

    if (!button || !title) {
        return;
    }

    if (!title.dataset.originalTitle) {
        title.dataset.originalTitle = title.textContent.trim();
    }

    button.addEventListener("click", () => {
        if (card.classList.contains("content-card--expired")) {
            return;
        }

        card.classList.add("content-card--expired");
        title.textContent = EXPIRED_TITLE;

        setTimeout(() => {
            card.classList.remove("content-card--expired");
            title.textContent = title.dataset.originalTitle;
        }, EXPIRED_DURATION_MS);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const triggerBtn = document.getElementById('trigger-jomo');
    const jomoPopup = document.getElementById('jomo-popup');

    if (triggerBtn && jomoPopup) {
        triggerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            jomoPopup.classList.add('is-active');
            jomoPopup.setAttribute('aria-hidden', 'false');
            document.body.classList.add('jomo-locked');
        });
    }
});
