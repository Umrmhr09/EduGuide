// ==========================
// Register Form Validation
// ==========================

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Name Validation
    if (name.length < 3) {
        alert("Please enter your full name.");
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
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Password Length
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    // Password Match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("🎉 Registration Successful!");

    registerForm.reset();

    // Redirect to Login Page
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);

});

// ==========================
// Show / Hide Password
// ==========================

const passwordField = document.getElementById("password");
const confirmField = document.getElementById("confirmPassword");

function addEyeIcon(input) {

    const eye = document.createElement("i");

    eye.className = "fas fa-eye";

    eye.style.position = "absolute";
    eye.style.right = "15px";
    eye.style.top = "50%";
    eye.style.transform = "translateY(-50%)";
    eye.style.cursor = "pointer";
    eye.style.color = "#666";

    input.parentElement.appendChild(eye);

    eye.addEventListener("click", () => {

        if (input.type === "password") {
            input.type = "text";
            eye.className = "fas fa-eye-slash";
        } else {
            input.type = "password";
            eye.className = "fas fa-eye";
        }

    });

}

addEyeIcon(passwordField);
addEyeIcon(confirmField);

// ==========================
// Input Focus Animation
// ==========================

const inputs = document.querySelectorAll(".input-box input");

inputs.forEach(input => {

    input.addEventListener("focus", () => {
        input.parentElement.style.transform = "scale(1.02)";
        input.parentElement.style.transition = ".3s";
    });

    input.addEventListener("blur", () => {
        input.parentElement.style.transform = "scale(1)";
    });

});

// ==========================
// Welcome Animation
// ==========================

window.addEventListener("load", () => {

    const container = document.querySelector(".register-container");

    container.style.opacity = "0";
    container.style.transform = "translateY(30px)";
    container.style.transition = ".8s";

    setTimeout(() => {

        container.style.opacity = "1";
        container.style.transform = "translateY(0)";

    }, 200);

});