const products = [
  { id: 1, name: "Floral Dress", price: 1200 },
  { id: 2, name: "Handbag", price: 800 },
  { id: 1, name: "Heels", price: 1500 },
  { id: 2, name: "Shoes", price: 1200 },
  { id: 1, name: "Kurti Set", price: 1000 },
  { id: 2, name: "Sunglasses", price: 600 },
  { id: 1, name: "Watch", price: 2000 },
  { id: 2, name: "Makeup Kit", price: 1800 },
  { id: 3, name: "Skirt", price: 900 }
];

const container = document.getElementById("products");

products.forEach(p => {
  const div = document.createElement("div");
  div.className = "product";

  div.innerHTML = `
    <h3>${p.name}</h3>
    <p>₹${p.price}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;

  container.appendChild(div);
});

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = products.find(p => p.id === id);

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart ✅");
}