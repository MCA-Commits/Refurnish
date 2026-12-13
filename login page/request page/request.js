const requestParams = new URLSearchParams(window.location.search);
const productId = requestParams.get("id");
let product = null;

try {
  if (productId) {
    product = window.RefurnishProducts.getAll().find(
      (item) => String(item.id) === productId,
    );
  } else if (requestParams.has("name")) {
    product = Object.fromEntries(
      ["name", "category", "price", "location", "condition", "image"].map(
        (key) => [key, requestParams.get(key) || ""],
      ),
    );
  }
} catch (error) {
  console.error("Could not load the selected furniture listing.", error);
}

if (product) {
  document.getElementById("furnitureName").textContent = product.name;
  document.getElementById("furniturePrice").textContent =
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(product.price) || 0);
  document.getElementById("furnitureCategory").textContent = product.category;
  document.getElementById("furnitureCondition").textContent =
    product.condition;
  document.getElementById("furnitureLocation").textContent = product.location;
  document.getElementById("furnitureDescription").textContent =
    product.description || "No additional description was provided.";

  const image = document.getElementById("furnitureImage");
  image.src = product.image;
  image.alt = product.alt || product.name;
  document.title = `${product.name} | ReFurnish`;
} else {
  document.getElementById("furnitureName").textContent =
    "No furniture selected";
  document.getElementById("furniturePrice").textContent = "";
  document.getElementById("furnitureDescription").textContent =
    "Choose a product from the marketplace to view its details and send a request.";
  document.getElementById("requestForm").hidden = true;
}

const currentUser = window.RefurnishUserSession.getCurrentUser();
if (currentUser) {
  document.getElementById("name").value = currentUser.name;
  document.getElementById("email").value = currentUser.email || "";
}

document
  .getElementById("requestForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const type = document.getElementById("type").value;
    const description = document.getElementById("description").value.trim();

    document.getElementById("message").textContent =
      `Thank you ${name}! Your ${type} request for ${product.name} has been submitted successfully.`;

    console.log({
      productId: product.id || productId || null,
      product: product.name,
      name,
      email,
      phone,
      type,
      description,
    });

    this.reset();
  });
