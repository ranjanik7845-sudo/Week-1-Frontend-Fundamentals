alert("JavaScript is connected!");
/* ==============================
   CONTACT FORM
============================== */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const status = document.getElementById("form-status");

        status.textContent =
            "Thank you! Your form has been completed successfully. This is a demo; no message was sent.";

        contactForm.reset();
    });
}


/* ==============================
   LIGHT AND DARK MODE
============================== */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme") || "dark";

document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton() {
    if (themeToggle) {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        themeToggle.textContent =
            currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            currentTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("theme", newTheme);

        updateThemeButton();
    });
}
