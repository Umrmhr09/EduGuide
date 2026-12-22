// ==========================
// Colleges Search
// ==========================

const searchInput = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");
const cards = document.querySelectorAll(".card");

function searchCollege() {

    let value = searchInput.value.toLowerCase();

    cards.forEach(card => {

        let title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

searchBtn.addEventListener("click", searchCollege);

searchInput.addEventListener("keyup", searchCollege);

// ==========================
// Apply Button
// ==========================

const applyBtns = document.querySelectorAll(".card button");

applyBtns.forEach(button => {

    button.addEventListener("click", () => {

        alert("Application page will open soon.");

    });

});

// ==========================
// Card Hover Animation
// ==========================

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";
        card.style.transition = ".3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ==========================
// Scroll Animation
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = ".6s";

    observer.observe(card);

});

// ==========================
// Pagination (Demo)
// ==========================

const pageButtons = document.querySelectorAll(".pagination button");

pageButtons.forEach(button => {

    button.addEventListener("click", () => {

        pageButtons.forEach(btn => btn.style.background = "#0d6efd");

        button.style.background = "#198754";

        alert("Page " + button.innerText);

    });

});

// ==========================
// Smooth Scroll to Top
// ==========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        if (!document.querySelector(".top-btn")) {

            let topBtn = document.createElement("button");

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
            topBtn.style.cursor = "pointer";
            topBtn.style.fontSize = "20px";

            topBtn.onclick = () => {

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            };

        }

    }

});

// ==========================
// Mobile Menu
// ==========================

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