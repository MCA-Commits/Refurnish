// Get the request form

document
  .getElementById("requestForm")
  .addEventListener("submit", function (event) {
    // Prevent page refresh
    event.preventDefault();

    // Get user details
    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    let type = document.getElementById("type").value;

    let description = document.getElementById("description").value;

    // Display success message
    document.getElementById("message").innerHTML =
      "Thank you " +
      name +
      "! Your " +
      type +
      " request has been submitted successfully.";

    // Display request details in console
    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Request Type: " + type);
    console.log("Message: " + description);

    // Clear form after submission
    document.getElementById("requestForm").reset();
  });
