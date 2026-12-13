const loginCard = document.getElementById("loginCard");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");
const email = document.getElementById("email");
const remember = document.getElementById("remember");
const adminLoginButton = document.getElementById("adminLoginButton");

function rememberEmail(username) {
    if (remember.checked) {
        localStorage.setItem("refurnishEmail", username);
    } else {
        localStorage.removeItem("refurnishEmail");
    }
}

function signInAsAdmin() {
    const username = email.value.trim();
    const userPassword = password.value;

    errorMessage.style.color = "#c0392b";

    if (!username || !userPassword) {
        errorMessage.textContent = "Enter the admin email and password.";
        return false;
    }

    try {
        if (!window.RefurnishAdminAuth.signIn(username, userPassword)) {
            errorMessage.textContent = "The admin email or password is incorrect.";
            return false;
        }
    } catch (error) {
        console.error("Could not save the admin sign-in session.", error);
        errorMessage.textContent =
            "Admin sign-in could not be saved in this browser. Check browser storage and try again.";
        return false;
    }

    rememberEmail(username);
    errorMessage.style.color = "#345c43";
    errorMessage.textContent = "Admin sign-in successful. Opening dashboard...";
    window.setTimeout(() => {
        window.location.href = "adminDashboard/admin.html";
    }, 500);
    return true;
}

adminLoginButton.addEventListener("click", signInAsAdmin);

// Restore remembered email
window.addEventListener("DOMContentLoaded", () => {
    const savedEmail = localStorage.getItem("refurnishEmail");

    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
    }
});
// Show / Hide Password
togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
        togglePassword.setAttribute("aria-label", "Hide password");
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
        togglePassword.setAttribute("aria-label", "Show password");
    }
});
// 3D Mouse Movement
loginCard.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = loginCard.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = ((centerY - y) / centerY) * 8;

    loginCard.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
// Reset card position
loginCard.addEventListener("mouseleave", () => {
    loginCard.style.transform =
        "rotateX(0deg) rotateY(0deg)";
});
// Glowing cursor
const cursor = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    cursor.style.display = "block";
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    // Create cursor trail
    const dot = document.createElement("div");
    dot.className = "trail-dot";
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
    document.body.appendChild(dot);
    setTimeout(() => {
        dot.remove();
    }, 700);
});

document.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
        cursor.style.display = "none";
    }
});

// Login Form Validation
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = email.value.trim();
    const userPassword = password.value.trim();

    errorMessage.style.color = "#c0392b";

    if (username === "" || userPassword === "") {
        errorMessage.textContent =
            "Please enter both username and password.";
        return;
    }

    if (userPassword.length < 6) {
        errorMessage.textContent =
            "Password must contain at least 6 characters.";
        return;
    }

    if (signInAsAdmin()) {
        return;
    }

    let currentUser;
    try {
        currentUser = window.RefurnishUserSession.signIn(username);
    } catch (error) {
        console.error("Could not load the saved user profile.", error);
        errorMessage.textContent =
            "Your saved profile could not be loaded. Check browser storage and try again.";
        return;
    }

    if (!currentUser) {
        errorMessage.textContent =
            "No registered profile was found. Please create an account first.";
        return;
    }

    // Remember email only, never store the password
    rememberEmail(username);

    errorMessage.style.color = "#345c43";
    errorMessage.textContent =
        `Welcome back, ${currentUser.name}! Returning to the home page...`;

    window.setTimeout(() => {
        window.location.href = "../index.html";
    }, 1000);
});

// Forgot Password
document.getElementById("forgotPassword")
    .addEventListener("click", (e) => {
        e.preventDefault();
        alert("Please connect your password recovery feature.");
    });

