// ===============================
// Mobile Menu
// ===============================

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

// ===============================
// Scroll Animation
// ===============================

const elements = document.querySelectorAll(
".mission-box, .why-box, .founder-card, .team-card, .about-image, .about-content");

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

elements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all .8s ease";

    observer.observe(element);

});

// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".why-box h3");
let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    const section = document.querySelector(".why-us");

    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const text = counter.innerText;

            const number = parseInt(text);

            let count = 0;

            const speed = number / 100;

            function updateCounter() {

                count += speed;

                if (count < number) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = text;

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener("scroll", startCounter);

// ===============================
// Founder Social Links
// ===============================

const socialLinks = document.querySelectorAll(".social-icons a");

socialLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        alert("Social media link will be added soon.");

    });

});

// ===============================
// CTA Button
// ===============================

const ctaButton = document.querySelector(".cta .btn");

if (ctaButton) {

    ctaButton.addEventListener("click", function(e){

        e.preventDefault();

        window.location.href = "contact.html";

    });

}

// ===============================
// Active Navigation
// ===============================

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    if(link.href === window.location.href){

        link.classList.add("active");

    }

});