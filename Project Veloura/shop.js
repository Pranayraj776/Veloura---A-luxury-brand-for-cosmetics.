const PLACEHOLDER = "images/placeholder.jpg";

// helper: pick the best image candidate
function getImageSrc(p) {
  // api_featured_image is often more reliable than image_link
  const candidates = [p.api_featured_image, p.image_link];
  return candidates.find(u => typeof u === "string" && u.trim().length > 0) || PLACEHOLDER;
}

// helper: preload and resolve to a usable src (or placeholder)
function loadImage(src) {
  return new Promise(resolve => {
    const test = new Image();
    test.onload = () => resolve(src);
    test.onerror = () => resolve(PLACEHOLDER);
    test.src = src;
  });
}

async function renderShop() {
  const container = document.getElementById("product-list");
  container.innerHTML = "<p>Loading products…</p>";

  try {
    const res = await fetch("https://makeup-api.herokuapp.com/api/v1/products.json?product_type=lipstick");
    const data = await res.json();

    // take more than 12 because some images may fail; we’ll filter after preload
    const candidates = data.slice(0, 40);

    const productsToShow = [];
    for (const p of candidates) {
      const src = await loadImage(getImageSrc(p)); // validates image URL
      productsToShow.push({
        ...p,
        _image: src,
        _price: (Math.random() * 2000 + 1000).toFixed(0),
        _brand: p.brand ? p.brand.toUpperCase() : "VELOURA",
        _name: p.name || "Luxury Product"
      });
      if (productsToShow.length === 12) break; // show 12 valid cards
    }

    // render
    container.innerHTML = "";
    productsToShow.forEach(p => {
      const card = document.createElement("div");
      card.className = "product-card";

      // build DOM so we can attach onerror as a second safety net
      const img = document.createElement("img");
      img.src = p._image;
      img.alt = p._name;
      img.loading = "lazy";
      img.onerror = () => (img.src = PLACEHOLDER);

      const title = document.createElement("h3");
      title.textContent = p._name;

      const brand = document.createElement("p");
      brand.textContent = p._brand;

      const price = document.createElement("p");
      price.className = "price";
      price.textContent = `₹${p._price}`;

      const btns = document.createElement("div");
      btns.className = "buttons";

      const addBtn = document.createElement("button");
      addBtn.className = "add-btn";
      addBtn.textContent = "Add to Cart";
      addBtn.onclick = () => {
        addToCart(p);
        addBtn.textContent = "Added ✓";
        addBtn.style.backgroundColor = "#b8932f";
      };

      const wishBtn = document.createElement("button");
      wishBtn.className = "wishlist-btn";
      wishBtn.textContent = "♡";
      wishBtn.onclick = () => {
        addToWishlist(p);
        wishBtn.textContent = "♥";
        wishBtn.style.color = "#d4af37";
      };

      btns.append(addBtn, wishBtn);
      card.append(img, title, brand, price, btns);
      container.appendChild(card);
    });

    if (!productsToShow.length) {
      container.innerHTML = "<p>Couldn’t load product images right now. Try again in a moment.</p>";
    }
  } catch (e) {
    console.error(e);
    container.innerHTML = "<p>Failed to load products.</p>";
  }
}

renderShop();

// cart / wishlist (unchanged)
function addToCart(item) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({
    name: item._name || item.name,
    brand: item.brand,
    image: item._image || item.image_link || item.api_featured_image || PLACEHOLDER,
    price: item._price || (Math.random() * 2000 + 1000).toFixed(0)
  });
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToWishlist(item) {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  if (!wishlist.find(w => w.name === (item._name || item.name))) {
    wishlist.push({
      name: item._name || item.name,
      brand: item.brand,
      image: item._image || item.image_link || item.api_featured_image || PLACEHOLDER,
      price: item._price || (Math.random() * 2000 + 1000).toFixed(0)
    });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
}
