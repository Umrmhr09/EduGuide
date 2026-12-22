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
// Contact Form Validation
// ===========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const phone = contactForm.querySelector('input[type="tel"]').value.trim();
    const course = contactForm.querySelector("select").value;
    const message = contactForm.querySelector("textarea").value.trim();

    // Name Validation
    if (name.length < 3) {
        alert("Please enter a valid name.");
        return;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone Validation
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        alert("Enter a valid 10-digit mobile number.");
        return;
    }

    // Course Validation
    if (course === "") {
        alert("Please select a course.");
        return;
    }

    // Message Validation
    if (message.length < 10) {
        alert("Message should contain at least 10 characters.");
        return;
    }

    alert("✅ Thank You! Your enquiry has been submitted successfully.");

    contactForm.reset();

});

// ===========================
// Card Hover Animation
// ===========================

const cards = document.querySelectorAll(".info-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});

// ===========================
// Scroll Reveal Animation
// ===========================

const revealElements = document.querySelectorAll(
    ".info-card, .contact-form, .contact-image, .map"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "0.7s ease";

    observer.observe(element);

});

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
// Floating WhatsApp Button
// ===========================

const whatsapp = document.createElement("a");

whatsapp.href = "https://wa.me/7051282413";
whatsapp.target = "_blank";

whatsapp.innerHTML = '<i class="fab fa-whatsapp"></i>';

document.body.appendChild(whatsapp);

whatsapp.style.position = "fixed";
whatsapp.style.bottom = "80px";
whatsapp.style.right = "20px";
whatsapp.style.width = "55px";
whatsapp.style.height = "55px";
whatsapp.style.background = "#25D366";
whatsapp.style.color = "#fff";
whatsapp.style.display = "flex";
whatsapp.style.justifyContent = "center";
whatsapp.style.alignItems = "center";
whatsapp.style.borderRadius = "50%";
whatsapp.style.fontSize = "28px";
whatsapp.style.textDecoration = "none";
whatsapp.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";
whatsapp.style.zIndex = "999";

whatsapp.addEventListener("mouseenter", () => {
    whatsapp.style.transform = "scale(1.1)";
});

whatsapp.addEventListener("mouseleave", () => {
    whatsapp.style.transform = "scale(1)";
});