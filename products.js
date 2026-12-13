(function (global) {
  const storageKey = "refurnishProducts";

  function getAll() {
    const storedProducts = global.localStorage.getItem(storageKey);

    if (storedProducts === null) {
      return [];
    }

    const products = JSON.parse(storedProducts);

    if (!Array.isArray(products)) {
      throw new Error("Saved furniture listings are not in the expected format.");
    }

    return products;
  }

  function saveAll(products) {
    if (!Array.isArray(products)) {
      throw new TypeError("Furniture listings must be saved as an array.");
    }

    global.localStorage.setItem(storageKey, JSON.stringify(products));
  }

  function add(product) {
    const products = getAll();
    products.push(product);
    saveAll(products);
    return product;
  }

  function remove(id) {
    const products = getAll();
    const remainingProducts = products.filter(
      (product) => String(product.id) !== String(id),
    );

    if (remainingProducts.length === products.length) {
      return false;
    }

    saveAll(remainingProducts);
    return true;
  }

  global.RefurnishProducts = Object.freeze({
    getAll,
    add,
    remove,
  });
})(window);
