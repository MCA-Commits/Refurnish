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
    message.textContent = "Please accept the Terms and Conditions.";
    return;
  }

  message.style.color = "#36734b";
  message.textContent = "✓ Signup form validated successfully!";

  console.log("Signup details:", {
    name,
    email,
    phone,
    role,
  });
});
