const listingForm = document.getElementById("listingForm");
const imageInput = document.getElementById("productImages");
const uploadZone = document.getElementById("uploadZone");
const photoPreview = document.getElementById("photoPreview");
const formMessage = document.getElementById("formMessage");
const photoHint = document.getElementById("photoHint");

const maxPhotos = 5;
const maxPhotoBytes = 2 * 1024 * 1024;
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
let selectedPhotos = [];
let previewUrls = [];

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
}

function renderPhotoPreviews() {
  previewUrls.forEach((url) => URL.revokeObjectURL(url));
  previewUrls = [];
  photoPreview.replaceChildren();

  selectedPhotos.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    previewUrls.push(url);

    const item = document.createElement("div");
    item.className = "photo-item";

    const image = document.createElement("img");
    image.src = url;
    image.alt = `Selected furniture photo ${index + 1}`;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-photo";
    removeButton.type = "button";
    removeButton.textContent = "\u00D7";
    removeButton.setAttribute("aria-label", `Remove photo ${index + 1}`);
    removeButton.addEventListener("click", () => {
      selectedPhotos.splice(index, 1);
      renderPhotoPreviews();
      imageInput.value = "";
    });

    item.append(image, removeButton);
    photoPreview.append(item);
  });

  photoHint.textContent = selectedPhotos.length
    ? `${selectedPhotos.length} of ${maxPhotos} photos selected.`
    : "Add at least one photo. Photos stay in this browser.";
}

function addPhotos(files) {
  const incomingPhotos = Array.from(files);
  const invalidPhoto = incomingPhotos.find((file) => !imageTypes.has(file.type));
  if (invalidPhoto) {
    showMessage("Choose JPG, PNG, or WEBP image files only.", "error");
    return;
  }

  if (selectedPhotos.length + incomingPhotos.length > maxPhotos) {
    showMessage(`Choose no more than ${maxPhotos} photos.`, "error");
    return;
  }

  const combinedSize = [...selectedPhotos, ...incomingPhotos].reduce(
    (total, file) => total + file.size,
    0,
  );
  if (combinedSize > maxPhotoBytes) {
    showMessage("Your photos must be 2 MB or smaller in total.", "error");
    return;
  }

  selectedPhotos = [...selectedPhotos, ...incomingPhotos];
  showMessage("", "");
  renderPhotoPreviews();
}

function readPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error(`Could not read ${file.name}.`));
      }
    });
    reader.addEventListener("error", () => {
      reject(reader.error || new Error(`Could not read ${file.name}.`));
    });
    reader.readAsDataURL(file);
  });
}

imageInput.addEventListener("change", () => {
  addPhotos(imageInput.files);
  imageInput.value = "";
});

["dragenter", "dragover"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  uploadZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    uploadZone.classList.remove("drag-over");
  });
});

uploadZone.addEventListener("drop", (event) => {
  addPhotos(event.dataTransfer.files);
});

listingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (selectedPhotos.length === 0) {
    showMessage("Add at least one furniture photo before saving.", "error");
    imageInput.focus();
    return;
  }

  const formData = new FormData(listingForm);
  const name = formData.get("name").trim();

  try {
    const images = await Promise.all(selectedPhotos.map(readPhoto));
    const savedListings = JSON.parse(
      localStorage.getItem("refurnishProducts") || "[]",
    );

    if (!Array.isArray(savedListings)) {
      throw new Error("Saved listings data is not in the expected format.");
    }

    const listing = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name,
      category: formData.get("category"),
      price: Number(formData.get("price")),
      location: formData.get("location").trim(),
      condition: formData.get("condition"),
      description: formData.get("description").trim(),
      images,
      image: images[0],
      alt: name,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "refurnishProducts",
      JSON.stringify([...savedListings, listing]),
    );

    listingForm.reset();
    selectedPhotos = [];
    renderPhotoPreviews();
    showMessage(
      `"${name}" was saved in this browser. It is not published to the online marketplace.`,
      "success",
    );
  } catch (error) {
    console.error("Could not save this furniture listing.", error);
    showMessage(
      "The listing could not be saved in this browser. Check available storage and try again.",
      "error",
    );
  }
});