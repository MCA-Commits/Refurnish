
// =====================================
// REFURNISH USER DASHBOARD
// =====================================

// SAMPLE FURNITURE DATA

let furniture = [
    {
        id: 1,
        name: "Modern Beige Sofa",
        category: "Sofa",
        type: "Sell",
        price: 5000,
        condition: "Good",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
    },
    {
        id: 2,
        name: "Wooden Dining Table",
        category: "Table",
        type: "Donate",
        price: 0,
        condition: "Excellent",
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500"
    },
    {
        id: 3,
        name: "Classic Wooden Chair",
        category: "Chair",
        type: "Recycle",
        price: 0,
        condition: "Needs Repair",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
    },
    {
        id: 4,
        name: "Minimal Wooden Bed",
        category: "Bed",
        type: "Sell",
        price: 6000,
        condition: "Good",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
    }
];

// RECEIVED REQUESTS

let receivedRequests = [
    {
        id: 101,
        requester: "Arun Kumar",
        furniture: "Modern Beige Sofa",
        type: "Purchase",
        date: "2026-12-10",
        status: "Pending"
    },
    {
        id: 102,
        requester: "Green Earth NGO",
        furniture: "Wooden Dining Table",
        type: "Donation",
        date: "2026-12-11",
        status: "Pending"
    }
];

// SENT REQUESTS

let sentRequests = [
    {
        id: 201,
        furniture: "Office Chair",
        owner: "Ramesh",
        type: "Purchase",
        date: "2026-12-09",
        status: "Accepted"
    },
    {
        id: 202,
        furniture: "Metal Wardrobe",
        owner: "Suresh",
        type: "Recycle",
        date: "2026-12-11",
        status: "Pending"
    }
];

// PICKUP DATA

let pickups = [
    {
        id: 301,
        furniture: "Office Chair",
        date: "2026-12-15",
        address: "Anthiyur, Erode",
        status: "Scheduled"
    }
];

// =====================================
// NAVIGATION
// =====================================

const navButtons = document.querySelectorAll(".nav-link[data-page]");

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-link[data-page]").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    const selectedButton = document.querySelector(
        `.nav-link[data-page="${pageId}"]`
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    const titles = {
        overview: "Dashboard Overview",
        furniture: "My Furniture",
        received: "Received Requests",
        sent: "Sent Requests",
        pickup: "Pickup Schedule",
        tracking: "Track Request Status"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId];

    document.getElementById("sidebar").classList.remove("open");

    renderAll();
}

navButtons.forEach(button => {

    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });

});

// MOBILE SIDEBAR

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});

// =====================================
// STATUS BADGE
// =====================================

function badge(status) {

    const classes = {
        Pending: "pending",
        Accepted: "accepted",
        Rejected: "rejected",
        Completed: "completed",
        Scheduled: "scheduled"
    };

    return `<span class="status ${classes[status] || 'pending'}">
        ${status}
    </span>`;
}

// =====================================
// RENDER FURNITURE
// =====================================

function renderFurniture() {

    const grid = document.getElementById("furnitureGrid");
    const recent = document.getElementById("recentFurniture");

    grid.innerHTML = "";

    furniture.forEach(item => {

        grid.innerHTML += `
            <div class="furniture-card">

                <img src="${item.image}" alt="${item.name}"
                     onerror="this.src='https://placehold.co/500x300?text=Furniture'">

                <div class="furniture-body">

                    ${badge(item.type === "Recycle" ? "Pending" : "Accepted")}

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>${escapeHTML(item.category)} · ${escapeHTML(item.condition)}</p>

                    <p>Listing: ${escapeHTML(item.type)}</p>

                    <div class="furniture-footer">

                        <strong>₹${Number(item.price).toLocaleString("en-IN")}</strong>

                        <div>
                            <button class="small-btn edit"
                                onclick="editFurniture(${item.id})">
                                Edit
                            </button>

                            <button class="small-btn delete"
                                onclick="deleteFurniture(${item.id})">
                                Delete
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        `;
    });

    // Recent furniture

    recent.innerHTML = "";

    furniture.slice(-3).reverse().forEach(item => {

        recent.innerHTML += `
            <div class="recent-item">

                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h4>${escapeHTML(item.name)}</h4>
                    <p>${escapeHTML(item.type)} · ${escapeHTML(item.condition)}</p>
                </div>

                <strong>₹${Number(item.price).toLocaleString("en-IN")}</strong>

            </div>
        `;
    });

    if (furniture.length === 0) {
        grid.innerHTML = "<p>No furniture uploaded yet.</p>";
        recent.innerHTML = "<p>No recent furniture.</p>";
    }

    updatePickupOptions();
}

// =====================================
// ADD FURNITURE
// =====================================

function openAddModal() {

    document.getElementById("furnitureForm").reset();

    document.getElementById("editId").value = "";

    document.getElementById("modalTitle").textContent =
        "Add Furniture";

    document.getElementById("furniturePrice").value = 0;

    document.getElementById("furnitureModal").classList.add("show");
}

function closeModal() {

    document.getElementById("furnitureModal").classList.remove("show");

}

document.getElementById("furnitureForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const editId = document.getElementById("editId").value;

    const item = {

        id: editId ? Number(editId) : Date.now(),

        name: document.getElementById("furnitureName").value.trim(),

        category: document.getElementById("furnitureCategory").value,

        type: document.getElementById("furnitureType").value,

        price: Number(document.getElementById("furniturePrice").value),

        condition: document.getElementById("furnitureCondition").value,

        image: document.getElementById("furnitureImage").value.trim() ||
            "https://placehold.co/500x300?text=Furniture"

    };

    if (editId) {

        const index = furniture.findIndex(x => x.id === Number(editId));

        if (index !== -1) {
            furniture[index] = item;
        }

        alert("Furniture updated successfully!");

    } else {

        furniture.push(item);

        alert("Furniture added successfully!");

    }

    closeModal();

    renderAll();

});

// =====================================
// EDIT FURNITURE
// =====================================

function editFurniture(id) {

    const item = furniture.find(x => x.id === id);

    if (!item) return;

    document.getElementById("editId").value = item.id;
    document.getElementById("furnitureName").value = item.name;
    document.getElementById("furnitureCategory").value = item.category;
    document.getElementById("furnitureType").value = item.type;
    document.getElementById("furniturePrice").value = item.price;
    document.getElementById("furnitureCondition").value = item.condition;
    document.getElementById("furnitureImage").value = item.image;

    document.getElementById("modalTitle").textContent =
        "Edit Furniture";

    document.getElementById("furnitureModal").classList.add("show");

}

// =====================================
// DELETE FURNITURE
// =====================================

function deleteFurniture(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this furniture?"
    );

    if (!confirmDelete) return;

    furniture = furniture.filter(item => item.id !== id);

    alert("Furniture deleted successfully!");

    renderAll();

}

// =====================================
// RECEIVED REQUESTS
// =====================================

function renderReceived() {

    const table = document.getElementById("receivedTable");

    table.innerHTML = "";

    receivedRequests.forEach(request => {

        let actions = "";

        if (request.status === "Pending") {

            actions = `
                <button class="small-btn accept"
                    onclick="updateRequest(${request.id}, 'Accepted')">
                    Accept
                </button>

                <button class="small-btn reject"
                    onclick="updateRequest(${request.id}, 'Rejected')">
                    Reject
                </button>
            `;

        } else {
            actions = badge(request.status);
        }

        table.innerHTML += `
            <tr>
                <td><strong>${escapeHTML(request.requester)}</strong></td>
                <td>${escapeHTML(request.furniture)}</td>
                <td>${escapeHTML(request.type)}</td>
                <td>${escapeHTML(request.date)}</td>
                <td>${badge(request.status)}</td>
                <td>${actions}</td>
            </tr>
        `;
    });

    if (receivedRequests.length === 0) {
        table.innerHTML = `
            <tr><td colspan="6" class="empty-row">No received requests.</td></tr>
        `;
    }
}

// ACCEPT OR REJECT REQUEST

function updateRequest(id, status) {

    const request = receivedRequests.find(x => x.id === id);

    if (!request) return;

    const confirmAction = confirm(
        `Are you sure you want to ${status.toLowerCase()} this request?`
    );

    if (!confirmAction) return;

    request.status = status;

    alert(`Request ${status.toLowerCase()} successfully!`);

    renderAll();

}

// =====================================
// SENT REQUESTS
// =====================================

function renderSent() {

    const table = document.getElementById("sentTable");

    table.innerHTML = "";

    sentRequests.forEach(request => {

        table.innerHTML += `
            <tr>
                <td><strong>${escapeHTML(request.furniture)}</strong></td>
                <td>${escapeHTML(request.owner)}</td>
                <td>${escapeHTML(request.type)}</td>
                <td>${escapeHTML(request.date)}</td>
                <td>${badge(request.status)}</td>
            </tr>
        `;
    });

    if (sentRequests.length === 0) {
        table.innerHTML = `
            <tr><td colspan="5" class="empty-row">No sent requests.</td></tr>
        `;
    }
}

// =====================================
// PICKUP SCHEDULING
// =====================================

function updatePickupOptions() {

    const select = document.getElementById("pickupFurniture");

    const current = select.value;

    select.innerHTML = `<option value="">Select furniture</option>`;

    furniture.forEach(item => {

        const option = document.createElement("option");

        option.value = item.id;
        option.textContent = item.name;

        select.appendChild(option);

    });

    if (furniture.some(item => String(item.id) === current)) {
        select.value = current;
    }
}

// Minimum pickup date is today

const pickupDateInput = document.getElementById("pickupDate");

const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

pickupDateInput.min = localToday;

document.getElementById("pickupForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const furnitureId = Number(
        document.getElementById("pickupFurniture").value
    );

    const item = furniture.find(x => x.id === furnitureId);

    if (!item) {
        alert("Please select a valid furniture item.");
        return;
    }

    const date = pickupDateInput.value;

    if (date < localToday) {
        alert("Please select today or a future date.");
        return;
    }

    const pickup = {

        id: Date.now(),

        furniture: item.name,

        date: date,

        address: document.getElementById("pickupAddress").value.trim(),

        status: "Scheduled"

    };

    pickups.push(pickup);

    alert("Pickup scheduled successfully!");

    this.reset();

    pickupDateInput.min = localToday;

    renderAll();

});

function renderPickups() {

    const list = document.getElementById("pickupList");

    list.innerHTML = "";

    pickups.forEach(item => {

        list.innerHTML += `
            <div class="pickup-item">

                <div>
                    <strong>${escapeHTML(item.furniture)}</strong>
                    <p><i data-lucide="calendar"></i> ${escapeHTML(item.date)}</p>
                    <p>${escapeHTML(item.address)}</p>
                </div>

                ${badge(item.status)}

            </div>
        `;
    });

    if (pickups.length === 0) {
        list.innerHTML = "<p>No pickups scheduled yet.</p>";
    }
}

// =====================================
// TRACK REQUEST STATUS
// =====================================

function renderTracking() {

    const table = document.getElementById("trackingTable");

    table.innerHTML = "";

    const allRequests = [
        ...receivedRequests,
        ...sentRequests
    ];

    allRequests.forEach(request => {

        let progress = 0;

        if (request.status === "Pending") progress = 25;
        if (request.status === "Accepted") progress = 50;
        if (request.status === "Rejected") progress = 0;
        if (request.status === "Completed") progress = 100;

        const pickup = pickups.find(p =>
            p.furniture === request.furniture
        );

        if (pickup && request.status === "Accepted") {
            progress = 75;
        }

        table.innerHTML += `
            <tr>
                <td>#${request.id}</td>
                <td>${escapeHTML(request.furniture)}</td>
                <td>${escapeHTML(request.type)}</td>
                <td>${badge(request.status)}</td>
                <td>
                    <div style="background:#e9eee9;width:110px;height:7px;border-radius:10px;overflow:hidden">
                        <div style="background:#26734d;width:${progress}%;height:100%;border-radius:10px"></div>
                    </div>
                    <small>${progress}%</small>
                </td>
            </tr>
        `;
    });

    if (allRequests.length === 0) {
        table.innerHTML = `
            <tr><td colspan="5" class="empty-row">No requests to track.</td></tr>
        `;
    }
}

// =====================================
// DASHBOARD STATISTICS
// =====================================

function updateStatistics() {

    document.getElementById("totalFurniture").textContent =
        furniture.length;

    document.getElementById("totalReceived").textContent =
        receivedRequests.length;

    document.getElementById("totalSent").textContent =
        sentRequests.length;

    document.getElementById("totalCompleted").textContent =
        [...receivedRequests, ...sentRequests]
        .filter(x => x.status === "Completed").length;
}

// =====================================
// BASIC HTML ESCAPING
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// =====================================
// REFRESH ALL DASHBOARD DATA
// =====================================

function renderAll() {

    renderFurniture();

    renderReceived();

    renderSent();

    renderPickups();

    renderTracking();

    updateStatistics();

    lucide.createIcons();
}

// =====================================
// LOGOUT
// =====================================

document.getElementById("logoutBtn").addEventListener("click", () => {

    if (confirm("Are you sure you want to logout?")) {
        alert("Logout demo completed.");
        // Connect this to your authentication logout later.
    }

});

// INITIAL LOAD

renderAll();
