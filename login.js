// ==========================
// Login Form Validation
// ==========================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password Validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    alert("✅ Login Successful!");

    // Redirect to Home Page
    window.location.href = "index.html";

});

// ==========================
// Show / Hide Password
// ==========================

const passwordInput = document.getElementById("password");

// Create Eye Icon
const eyeIcon = document.createElement("i");

eyeIcon.className = "fas fa-eye";

eyeIcon.style.position = "absolute";
eyeIcon.style.right = "15px";
eyeIcon.style.top = "50%";
eyeIcon.style.transform = "translateY(-50%)";
eyeIcon.style.cursor = "pointer";
eyeIcon.style.color = "#666";

// Add Eye Icon to Password Box
passwordInput.parentElement.appendChild(eyeIcon);

// Toggle Password
eyeIcon.addEventListener("click", () => {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        eyeIcon.className = "fas fa-eye-slash";

    } else {

        passwordInput.type = "password";
        eyeIcon.className = "fas fa-eye";

    }

});

// ==========================
// Input Focus Effect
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
// Social Login Buttons
// ==========================

const socialButtons = document.querySelectorAll(".social-login a");

socialButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        alert("Social Login Coming Soon!");

    });

});

// ==========================
// Forgot Password
// ==========================

const forgotLink = document.querySelector(".options a");

forgotLink.addEventListener("click", function (e) {

    e.preventDefault();

    const userEmail = prompt("Enter your registered email:");

    if (userEmail) {

        alert("Password reset link has been sent to " + userEmail);

    }

});

// ==========================
// Login Button Loading
// ==========================

const loginButton = document.querySelector("button");

loginButton.addEventListener("click", () => {

    loginButton.innerHTML = "Logging In...";

    setTimeout(() => {

        loginButton.innerHTML = "Login";

    }, 1500);

});

// ==========================
// Enter Key Login
// ==========================

document.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        loginForm.requestSubmit();

    }

});

// ==========================
// Welcome Animation
// ==========================

window.addEventListener("load", () => {

    const container = document.querySelector(".login-container");

    container.style.opacity = "0";
    container.style.transform = "translateY(30px)";
    container.style.transition = ".8s";

    setTimeout(() => {

        container.style.opacity = "1";
        container.style.transform = "translateY(0)";

    }, 200);

});