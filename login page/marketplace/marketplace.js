const featuredFurniture = window.RefurnishFeaturedProducts;

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const listingCount = document.getElementById("listingCount");
const emptyState = document.getElementById("emptyState");
const storageError = document.getElementById("storageError");
const categoryButtons = document.querySelectorAll(".category-btn");
let selectedCategory = "all";

function getVisibleFurniture() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const furniture = [
    ...featuredFurniture,
    ...window.RefurnishProducts.getAll(),
  ];
  const matchingFurniture = furniture.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const searchableText =
      `${item.name} ${item.category} ${item.location} ${item.condition}`.toLocaleLowerCase();

    return matchesCategory && searchableText.includes(query);
  });

  if (sortSelect.value === "price-low") {
    matchingFurniture.sort((first, second) => first.price - second.price);
  } else if (sortSelect.value === "price-high") {
    matchingFurniture.sort((first, second) => second.price - first.price);
  }

  return matchingFurniture;
}

function createProductCard(item) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.tabIndex = 0;
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", `View details for ${item.name}`);

  const requestUrl = new URL("../request page/request.html", window.location.href);
  if (item.id !== undefined && item.id !== null) {
    requestUrl.searchParams.set("id", String(item.id));
  } else {
    ["name", "category", "price", "location", "condition", "image"].forEach(
      (key) => requestUrl.searchParams.set(key, String(item[key])),
    );
  }

  const openRequestPage = () => {
    window.location.href = requestUrl.href;
  };

  card.addEventListener("click", (event) => {
    if (!event.target.closest("button")) {
      openRequestPage();
    }
  });
  card.addEventListener("keydown", (event) => {
    if (event.target === card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openRequestPage();
    }
  });

  const imageContainer = document.createElement("div");
  imageContainer.className = "product-image";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt || item.name;
  image.loading = "lazy";

  const condition = document.createElement("span");
  condition.className = "condition";
  condition.textContent = item.condition;

  const favorite = document.createElement("button");
  favorite.className = "favorite";
  favorite.type = "button";
  favorite.setAttribute("aria-label", `Add ${item.name} to favorites`);
  favorite.setAttribute("aria-pressed", "false");
  favorite.innerHTML = '<i data-lucide="heart" aria-hidden="true"></i>';
  favorite.addEventListener("click", () => {
    const isFavorite = favorite.classList.toggle("active");
    favorite.setAttribute("aria-pressed", String(isFavorite));
    favorite.setAttribute(
      "aria-label",
      `${isFavorite ? "Remove" : "Add"} ${item.name} ${isFavorite ? "from" : "to"} favorites`,
    );
  });

  const info = document.createElement("div");
  info.className = "product-info";
  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = item.category.toUpperCase();
  const name = document.createElement("h3");
  name.textContent = item.name;
  const bottom = document.createElement("div");
  bottom.className = "product-bottom";
  const price = document.createElement("strong");
  price.textContent = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(item.price);
  const location = document.createElement("span");
  location.innerHTML = '<i data-lucide="map-pin" aria-hidden="true"></i>';
  location.append(` ${item.location}`);

  imageContainer.append(image, condition, favorite);
  bottom.append(price, location);
  info.append(category, name, bottom);
  card.append(imageContainer, info);
  return card;
}

function renderFurniture() {
  try {
    const visibleFurniture = getVisibleFurniture();
    productGrid.replaceChildren(
      ...visibleFurniture.map((item) => createProductCard(item)),
    );
    listingCount.textContent = `${visibleFurniture.length} ${
      visibleFurniture.length === 1 ? "item" : "items"
    }`;
    emptyState.hidden = visibleFurniture.length !== 0;
    storageError.hidden = true;

    if (window.lucide) {
      window.lucide.createIcons();
    }
  } catch (error) {
    console.error("Could not load saved furniture listings.", error);
    productGrid.replaceChildren();
    listingCount.textContent = "";
    emptyState.hidden = true;
    storageError.hidden = false;
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderFurniture();
});

searchInput.addEventListener("input", renderFurniture);
sortSelect.addEventListener("change", renderFurniture);

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((categoryButton) => {
      const isSelected = categoryButton === button;
      categoryButton.classList.toggle("active", isSelected);
      categoryButton.setAttribute("aria-pressed", String(isSelected));
    });
    renderFurniture();
  });
});

renderFurniture();