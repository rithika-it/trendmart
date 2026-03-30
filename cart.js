if(cart.length == 0){
  container.innerHTML = "<h3>Your cart is empty <h3>";
} else {
  cart.forEach((item, index) => {total += item.price;
  })
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

const container = document.getElementById("cart");

cart.forEach((item, index) => {
  total += item.price;

  const div = document.createElement("div");
  div.innerHTML = `
    <p>${item.name} - ₹${item.price}</p>
    <button onclick="removeItem(${index})">Remove</button>
  `;
  container.appendChild(div);
});

document.getElementById("total").innerText = "Total: ₹" + total;

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}