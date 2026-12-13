const form = document.getElementById("signupForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const role = document.getElementById("role").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  message.style.color = "#d9534f";

  if (!name || !email || !phone || !role || !password || !confirmPassword) {
    message.textContent = "Please fill all the fields.";
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    message.textContent = "Enter a valid 10-digit phone number.";
    return;
  }

  if (password.length < 8) {
    message.textContent = "Password must contain at least 8 characters.";
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match.";
    return;
  }

  if (!terms) {
    message.textContent = "Please accept the Terms & Conditions.";
    return;
  }

  try {
    window.RefurnishUserSession.register({ name, email, phone, role });
  } catch (error) {
    console.error("Could not save this user profile.", error);
    message.textContent =
      "Registration could not be saved in this browser. Check available storage and try again.";
    return;
  }

  message.style.color = "#36734b";
  message.textContent = "✓ Registration successful! Taking you to the home page...";

  window.setTimeout(() => {
    window.location.href = "../../index.html";
  }, 1000);
});
