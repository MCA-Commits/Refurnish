// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const authActions = document.getElementById("authActions");

function renderUserNavigation() {
  const currentUser = window.RefurnishUserSession.getCurrentUser();

  if (!currentUser) {
    return;
  }

  const greeting = document.createElement("span");
  greeting.className = "user-greeting";
  greeting.textContent = `Hello, ${currentUser.name}`;

  const logoutButton = document.createElement("button");
  logoutButton.className = "login-btn logout-btn";
  logoutButton.type = "button";
  logoutButton.textContent = "Log Out";
  logoutButton.addEventListener("click", () => {
    window.RefurnishUserSession.signOut();
    window.location.reload();
  });

  authActions.replaceChildren(greeting, logoutButton);
}

renderUserNavigation();

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  menuToggle.innerHTML = navLinks.classList.contains("show")
    ? '<i data-lucide="x"></i>'
    : '<i data-lucide="menu"></i>';

  lucide.createIcons();
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    lucide.createIcons();
  });
});

// FURNITURE SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("furnitureSearch");
const searchBtn = document.getElementById("searchBtn");
const categoryButtons = document.querySelectorAll(".category-btn");
const homeProductGrid = document.getElementById("productGrid");
const productStorageError = document.getElementById("productStorageError");

function renderStoredHomeFurniture() {
  try {
    const storedProducts = window.RefurnishProducts.getAll();

    storedProducts.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.dataset.category = product.category;
      card.dataset.name = product.name;
      card.dataset.productId = product.id;

      const imageContainer = document.createElement("div");
      imageContainer.className = "product-image";

      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.alt || product.name;

      const condition = document.createElement("span");
      condition.className = "condition";
      condition.textContent = product.condition;

      const favorite = document.createElement("button");
      favorite.className = "favorite";
      favorite.type = "button";
      favorite.setAttribute("aria-label", `Add ${product.name} to favorites`);
      favorite.innerHTML = '<i data-lucide="heart"></i>';

      const info = document.createElement("div");
      info.className = "product-info";

      const category = document.createElement("span");
      category.className = "product-category";
      category.textContent = product.category.toUpperCase();

      const name = document.createElement("h3");
      name.textContent = product.name;

      const bottom = document.createElement("div");
      bottom.className = "product-bottom";

      const price = document.createElement("strong");
      price.textContent = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(product.price);

      const location = document.createElement("span");
      location.innerHTML = '<i data-lucide="map-pin"></i>';
      location.append(` ${product.location}`);

      const details = document.createElement("a");
      details.className = "view-product";
      details.href = "login page/marketplace/marketplace.html";
      details.textContent = "View Details";

      imageContainer.append(image, condition, favorite);
      bottom.append(price, location);
      info.append(category, name, bottom, details);
      card.append(imageContainer, info);
      homeProductGrid.append(card);
    });
  } catch (error) {
    console.error("Could not load saved furniture listings.", error);
    productStorageError.hidden = false;
  }
}

renderStoredHomeFurniture();

const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

function getRequestPageUrl(card) {
  const requestUrl = new URL(
    "login page/request page/request.html",
    window.location.href,
  );
  const productId = card.dataset.productId;

  if (productId) {
    requestUrl.searchParams.set("id", productId);
    return requestUrl.href;
  }

  const image = card.querySelector(".product-image img");
  const price = card.querySelector(".product-bottom strong");
  const location = card.querySelector(".product-bottom span");
  const condition = card.querySelector(".condition");
  const name = card.querySelector("h3");

  const details = {
    name: name ? name.textContent : "",
    category: card.dataset.category || "",
    price: price ? price.textContent.replace(/[^\d.]/g, "") : "",
    location: location ? location.textContent.trim() : "",
    condition: condition ? condition.textContent : "",
    image: image ? image.src : "",
  };

  Object.entries(details).forEach(([key, value]) => {
    requestUrl.searchParams.set(key, value);
  });
  return requestUrl.href;
}

productCards.forEach((card) => {
  card.setAttribute("role", "link");
  card.tabIndex = 0;

  const detailsLink = card.querySelector(".view-product");
  if (detailsLink) {
    detailsLink.href = getRequestPageUrl(card);
  }

  card.addEventListener("click", (event) => {
    if (!event.target.closest("button, a")) {
      window.location.href = getRequestPageUrl(card);
    }
  });

  card.addEventListener("keydown", (event) => {
    if (event.target === card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      window.location.href = getRequestPageUrl(card);
    }
  });
});

let selectedCategory = "all";

function filterFurniture() {
  const searchValue = searchInput.value.toLowerCase().trim();

  let visibleCount = 0;

  productCards.forEach((card) => {
    const name = card.dataset.name.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = name.includes(searchValue);
    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleCount === 0 ? "block" : "none";
}

// SEARCH BUTTON

searchBtn.addEventListener("click", filterFurniture);

// SEARCH WHILE TYPING

searchInput.addEventListener("input", filterFurniture);

// CATEGORY FILTER

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    filterFurniture();
  });
});

// FAVORITE BUTTON

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
});

// INITIALIZE ICONS

lucide.createIcons();
