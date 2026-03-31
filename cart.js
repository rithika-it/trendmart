document.addEventListener("DOMContentLoaded", function(){

// Get cart data
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cart-items");
let totalPrice = document.getElementById("total-price");

let total = 0;

// If cart empty
if(cart.length === 0){
cartItems.innerHTML = "<p>Your cart is empty 😔</p>";
totalPrice.innerText = "";
return;
}

// Display items
cart.forEach((item, index) => {

let div = document.createElement("div");
div.classList.add("cart-item");

// Item content
div.innerHTML = `
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">Remove</button>
`;

cartItems.appendChild(div);

// Add total
total += item.price;

});

// Show total price
totalPrice.innerText = "Total: ₹" + total;

});

// Remove single item
function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));

location.reload();
}

// Clear full cart
function clearCart(){
localStorage.removeItem("cart");
location.reload();
}