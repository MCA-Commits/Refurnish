const ADMIN_EMAIL = "admin@refurnish.local";
const ADMIN_PASSWORD = "DemoOnly-Admin-2026";
const adminLogin = document.getElementById("adminLogin");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginMessage = document.getElementById("adminLoginMessage");
const adminSidebar = document.getElementById("adminSidebar");
const adminMain = document.getElementById("adminMain");
const adminSessionKey = "refurnishAdminAuthenticated";

// Navigation between sections
const adminListings = document.getElementById("adminListings");
const adminListingCount = document.getElementById("adminListingCount");
const adminStorageMessage = document.getElementById("adminStorageMessage");

function showAdminDashboard() {
    adminLogin.hidden = true;
    adminSidebar.hidden = false;
    adminMain.hidden = false;
    renderAdminListings();
}

adminLoginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    if (email.toLocaleLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        adminLoginMessage.textContent = "The admin email or password is incorrect.";
        return;
    }

    try {
        window.sessionStorage.setItem(adminSessionKey, "true");
    } catch (error) {
        console.error("Could not save the admin sign-in session.", error);
        adminLoginMessage.textContent =
            "Sign-in could not be saved in this browser. Check browser storage and try again.";
        return;
    }

    adminLoginMessage.textContent = "";
    showAdminDashboard();
});

if (window.sessionStorage.getItem(adminSessionKey) === "true") {
    showAdminDashboard();
}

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

function renderAdminListings() {
    try {
        const products = [
            ...window.RefurnishFeaturedProducts.map((product) => ({
                ...product,
                isFeatured: true,
            })),
            ...window.RefurnishProducts.getAll(),
        ];
        adminListingCount.textContent = products.length;
        adminStorageMessage.hidden = true;
        adminListings.replaceChildren();

        if (products.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.colSpan = 6;
            cell.textContent = "No products added yet. Use Add Product to create a listing.";
            row.append(cell);
            adminListings.append(row);
            return;
        }

        products.forEach((product) => {
            const row = document.createElement("tr");
            const values = [
                product.id || "Featured",
                product.name,
                new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                }).format(product.price),
                product.category,
                product.createdAt
                    ? new Date(product.createdAt).toLocaleDateString()
                    : "—",
            ];

            values.forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = String(value);
                row.append(cell);
            });

            const actionCell = document.createElement("td");
            if (product.isFeatured) {
                actionCell.textContent = "Built-in";
            } else {
                const deleteButton = document.createElement("button");
                deleteButton.type = "button";
                deleteButton.className = "danger";
                deleteButton.textContent = "Delete";
                deleteButton.addEventListener("click", () => {
                    if (!confirm(`Delete "${product.name}" from the marketplace?`)) {
                        return;
                    }

                    try {
                        window.RefurnishProducts.remove(product.id);
                        renderAdminListings();
                    } catch (error) {
                        console.error("Could not delete the furniture listing.", error);
                        adminStorageMessage.textContent =
                            "The product could not be deleted from this browser. Check available storage and try again.";
                        adminStorageMessage.hidden = false;
                    }
                });
                actionCell.append(deleteButton);
            }
            row.append(actionCell);
            adminListings.append(row);
        });
    } catch (error) {
        console.error("Could not load admin furniture listings.", error);
        adminListingCount.textContent = "—";
        adminListings.replaceChildren();
        adminStorageMessage.textContent =
            "Saved listings could not be loaded from this browser. Check the browser's storage settings and reload.";
        adminStorageMessage.hidden = false;
    }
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
        window.sessionStorage.removeItem(adminSessionKey);
        adminLoginForm.reset();
        adminLoginMessage.textContent = "";
        adminSidebar.hidden = true;
        adminMain.hidden = true;
        adminLogin.hidden = false;
    }
}
