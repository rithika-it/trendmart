// Get existing cart or create new
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(name, price){

let product = {
name: name,
price: price
};

// Push product
cart.push(product);

// Save in localStorage
localStorage.setItem("cart", JSON.stringify(cart));

alert(name + " added to cart!");
}