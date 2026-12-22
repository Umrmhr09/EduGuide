// ===========================
// Mobile Menu
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

if (menuBtn && menu) {
    menuBtn.setAttribute("role", "button");
    menuBtn.setAttribute("aria-label", "Toggle navigation menu");
    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// ===========================
// Course Search
// ===========================

const searchInput = document.getElementById("searchInput");
const courseCards = document.querySelectorAll(".course-card");

function searchCourses() {

    const value = searchInput.value.toLowerCase();

    courseCards.forEach((card) => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const desc = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(value) || desc.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

if (searchInput) {
    searchInput.addEventListener("keyup", searchCourses);
}

// ===========================
// View Details Button
// ===========================

const detailButtons = document.querySelectorAll(".course-card a");

detailButtons.forEach((button) => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const course =
            this.parentElement.querySelector("h3").textContent;

        alert("More details about " + course + " will be available soon.");

    });

});

// ===========================
// Scroll Reveal Animation
// ===========================

const revealItems = document.querySelectorAll(
    ".course-card, .benefit-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

revealItems.forEach((item) => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "all 0.6s ease";

    observer.observe(item);

});

// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".benefit-box h3");

let started = false;

function startCounter() {

    if (started) return;

    const section = document.querySelector(".benefits");

    if (!section) return;

    const top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        started = true;

        counters.forEach((counter) => {

            const finalText = counter.innerText;

            const target = parseInt(finalText);

            let count = 0;

            const speed = target / 80;

            function update() {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = finalText;

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll", startCounter);

// ===========================
// Scroll To Top Button
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "45px";
topBtn.style.height = "45px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0d6efd";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===========================
// Active Navigation
// ===========================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {

    if (link.href === window.location.href) {
        link.classList.add("active");
    }

});