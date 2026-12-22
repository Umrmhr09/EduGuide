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
// Hero Background Slider
// ===========================

const hero = document.querySelector(".hero");

const images = [
    "images/hero1.jpg",
    "images/hero2.jpg",
    "images/hero3.jpg"
];

let index = 0;

function changeHeroImage() {

    hero.style.background =
        `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${images[index]}) center/cover no-repeat`;

    index++;

    if (index >= images.length) {
        index = 0;
    }
}

setInterval(changeHeroImage, 4000);

// ===========================
// Search Button
// ===========================

const searchBtn = document.querySelector(".search button");
const searchInput = document.querySelector(".search input");

searchBtn.addEventListener("click", () => {

    let college = searchInput.value.trim();

    if (college === "") {

        alert("Please enter a college name.");

    } else {

        alert("Searching for: " + college);

    }

});

// Press Enter to Search
searchInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        e.preventDefault();

        searchBtn.click();

    }

});

// ===========================
// Contact Form Validation
// ===========================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelectorAll('input[type="text"]')[1].value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || phone === "" || message === "") {

        alert("Please fill all fields.");

        return;
    }

    alert("Thank you! Your enquiry has been submitted.");

    form.reset();

});

// ===========================
// Smooth Scroll for Navigation
// ===========================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        if (href.startsWith("#") && href !== "#") {

            e.preventDefault();

            document.querySelector(href).scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===========================
// Reveal Animation on Scroll
// ===========================

const revealElements = document.querySelectorAll(
    ".card, .service, .review, .why-box div"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

// Initial styles
revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "0.6s ease";

});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".why-box h3");

let started = false;

function startCounters() {

    if (started) return;

    const section = document.querySelector(".why");
    const top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        started = true;

        counters.forEach(counter => {

            let target = parseInt(counter.innerText);
            let count = 0;

            let speed = target / 100;

            let update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                    if (target === 98) {
                        counter.innerText = "98%";
                    }

                    if (target === 5000) {
                        counter.innerText = "5000+";
                    }

                    if (target === 200) {
                        counter.innerText = "200+";
                    }

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", startCounters);