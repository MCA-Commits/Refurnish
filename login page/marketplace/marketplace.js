const furniture = [
  {
    name: "Modern Beige Sofa",
    category: "sofa",
    price: 5000,
    location: "Erode",
    condition: "Good condition",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700",
    alt: "Beige upholstered sofa in a bright living room",
  },
  {
    name: "Wooden Dining Table",
    category: "table",
    price: 3500,
    location: "Coimbatore",
    condition: "Excellent",
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=700",
    alt: "Wooden dining table",
  },
  {
    name: "Classic Wooden Chair",
    category: "chair",
    price: 1200,
    location: "Tiruppur",
    condition: "Good condition",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
    alt: "Wooden chair",
  },
  {
    name: "Minimal Wooden Bed",
    category: "bed",
    price: 7200,
    location: "Salem",
    condition: "Good condition",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
    alt: "Minimal wooden bed in a bedroom",
  },
  {
    name: "Compact Reading Chair",
    category: "chair",
    price: 1800,
    location: "Erode",
    condition: "Very good",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700",
    alt: "Comfortable accent chair",
  },
  {
    name: "Two-Seater Living Room Sofa",
    category: "sofa",
    price: 6400,
    location: "Coimbatore",
    condition: "Very good",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=700",
    alt: "Sofa in a warm living room",
  },
  {
    name: "Round Coffee Table",
    category: "table",
    price: 2200,
    location: "Tiruppur",
    condition: "Good condition",
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=700",
    alt: "Round wooden coffee table",
  },
  {
    name: "Oak Platform Bed",
    category: "bed",
    price: 8900,
    location: "Salem",
    condition: "Excellent",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
    alt: "Oak platform bed",
  },
];

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productGrid = document.getElementById("productGrid");
const listingCount = document.getElementById("listingCount");
const emptyState = document.getElementById("emptyState");
const categoryButtons = document.querySelectorAll(".category-btn");
let selectedCategory = "all";

function getVisibleFurniture() {
  const query = searchInput.value.trim().toLocaleLowerCase();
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

  const imageContainer = document.createElement("div");
  imageContainer.className = "product-image";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt;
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
  const visibleFurniture = getVisibleFurniture();
  productGrid.replaceChildren(
    ...visibleFurniture.map((item) => createProductCard(item)),
  );
  listingCount.textContent = `${visibleFurniture.length} ${
    visibleFurniture.length === 1 ? "item" : "items"
  }`;
  emptyState.hidden = visibleFurniture.length !== 0;

  if (window.lucide) {
    window.lucide.createIcons();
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