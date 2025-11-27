const products = [
  { name: "Smart Watch", price: 49.99, img: "https://images.unsplash.com/photo-1585421514738-018d6c1f1f57?auto=format&fit=crop&w=500&q=80" },
  { name: "Headphones", price: 29.99, img: "https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=500&q=80" },
  { name: "Camera", price: 99.99, img: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=500&q=80" }
];

if (document.getElementById("productGrid")) {
  let grid = document.getElementById("productGrid");
  grid.innerHTML = products.map(p => `
    <div class='product-card'>
      <img src='${p.img}' />
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <a class='btn' onclick="addToCart('${p.name}', ${p.price}, '${p.img}')">Add to Cart</a>
    </div>`).join('');
}

function addToCart(name, price, img) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let item = cart.find(x => x.name === name);

  if (item) item.quantity++;
  else cart.push({ name, price, img, quantity: 1 });

  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Added to cart!");
}

if (document.getElementById("cartItems")) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let container = document.getElementById("cartItems");
  let total = 0;

  container.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `<p>${item.name} - $${item.price} x ${item.quantity}</p>`;
  }).join('');

  document.getElementById("cartTotal").innerText = "Total: $" + total.toFixed(2);
}
