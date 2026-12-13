
// Navigation between sections
function showSection(sectionId, element) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(link => {
        link.classList.remove("active");
    });

    element.classList.add("active");

    document.getElementById("pageTitle").innerText =
        element.innerText.trim();
}


// Approve, Reject and Update Status
function updateStatus(button, status) {

    const row = button.closest("tr");

    const statusCell = row.querySelector(".status");

    if (statusCell) {
        statusCell.innerText = status;
    }

    alert("Status updated successfully: " + status);
}


// Block and Unblock Users
function toggleUser(button) {

    const row = button.closest("tr");

    const statusCell = row.cells[4];

    if (button.innerText === "Block") {

        statusCell.innerText = "Blocked";
        button.innerText = "Unblock";

    } else {

        statusCell.innerText = "Active";
        button.innerText = "Block";

    }

    alert("User status updated successfully!");
}


// Logout
function logout() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {
        window.location.href = "login.html";
    }
}

