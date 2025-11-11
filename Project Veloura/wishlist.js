const wishlistContainer = document.getElementById('wishlist-container');
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

if (wishlist.length === 0) {
  wishlistContainer.innerHTML = "<p>Your wishlist is empty 💔</p>";
} else {
  wishlist.forEach((item, index) => {
    const card = document.createElement('div');
    card.classList.add('wishlist-item');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.brand ? item.brand : "VELOURA"}</p>
      <p class="price">₹${item.price}</p>
      <button class="remove-btn" onclick="removeFromWishlist(${index})">Remove</button>
    `;
    wishlistContainer.appendChild(card);
  });
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  location.reload();
}
