
const products = [
    {id: 1, name: "T-Shirt", price: 20},
    {id: 2, name: "Jeans", price: 40},
    {id: 3, name: "Shoes", price: 60}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
    const productsDiv = document.getElementById("products");
    productsDiv.innerHTML = "";
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.className = "product";
        productDiv.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsDiv.appendChild(productDiv);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if(existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    saveCart();
    displayCart();
}

// Remove product completely
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Decrease quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if(item) {
        item.quantity -= 1;
        if(item.quantity <= 0) removeFromCart(productId);
    }
    saveCart();
    displayCart();
}

// Display cart items
function displayCart() {
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";
    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.innerHTML = `
            ${item.name} - $${item.price} x ${item.quantity} = $${item.price * item.quantity}
            <button onclick="decreaseQuantity(${item.id})">-</button>
            <button onclick="addToCart(${item.id})">+</button>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartDiv.appendChild(itemDiv);
    });
    updateTotal();
}

// Update total price
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("total").innerText = total;
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Initial display
displayProducts();
displayCart();