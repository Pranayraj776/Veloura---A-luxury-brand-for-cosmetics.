const container = document.getElementById('cart-container');
const totalDiv = document.getElementById('cart-total');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

if (cart.length === 0) {
  container.innerHTML = "<p>Your cart is empty 💔</p>";
} else {
  let total = 0;
  cart.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('cart-item');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>
    `;
    container.appendChild(card);
    total += Number(item.price);
  });

  totalDiv.innerHTML = `<p>Total: ₹${total.toFixed(0)}</p>`;
}
