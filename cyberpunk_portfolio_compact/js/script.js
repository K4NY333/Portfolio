// ===============================
// SELECT ELEMENTS
// ===============================
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const contactForm = document.getElementById("contactForm");
const themeToggle = document.getElementById("themeToggle");
const liveTime = document.getElementById("liveTime");

// ===============================
// MOBILE SIDEBAR TOGGLE
// ===============================
menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (sidebar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// Close sidebar after clicking a link
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

// ===============================
// ACTIVE SIDEBAR LINK ON SCROLL
// ===============================
function setActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 210) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// ===============================
// LIGHT / DARK MODE
// ===============================
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolioTheme", theme);

    if (theme === "light") {
        themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i><span>Light</span>`;
    } else {
        themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i><span>Dark</span>`;
    }
}

const savedTheme = localStorage.getItem("portfolioTheme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
});

// ===============================
// LIVE TIME
// ===============================
function updateLiveTime() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    liveTime.textContent = `${hours}:${minutes}:${seconds}`;
}

updateLiveTime();
setInterval(updateLiveTime, 1000);

// ===============================
// CONTACT FORM VALIDATION
// ===============================
contactForm.addEventListener("submit", (event) => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        event.preventDefault();
        alert("Please fill out all fields before sending.");
        return;
    }

    alert("Your message is being sent. Thank you!");
});
