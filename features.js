const scrollIndicator = document.querySelector("#scrollIndicator");

function updateScrollIndicator() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollIndicator.style.width = scrollPercent + "%";
}

window.addEventListener("scroll", updateScrollIndicator);
updateScrollIndicator();

const toTopBtn = document.querySelector("#toTopBtn");

function updateToTopButton() {
    toTopBtn.hidden = window.scrollY < 300;
}

window.addEventListener("scroll", updateToTopButton);
updateToTopButton();

toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


const themeToggle = document.querySelector("#themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
});


document.querySelectorAll(".read-more-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const extraText = btn.previousElementSibling;
        if (extraText && extraText.classList.contains("extra-text")) {
            const isHidden = extraText.hidden;
            extraText.hidden = !isHidden;
            btn.textContent = isHidden ? "Свернуть ▲" : "Подробнее ▼";
        }
    });
});