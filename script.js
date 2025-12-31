// ================= CART =================
let cartCount = 0;
let cartItems = [];

function addToCart(name, price) {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;

    cartItems.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cartItems));
}

// ================= SEARCH =================
document.addEventListener("DOMContentLoaded", () => {
    const search = document.getElementById("search");
    if (!search) return;

    search.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();
        let products = document.querySelectorAll(".product-card");

        products.forEach(product => {
            let title = product.querySelector("h3").innerText.toLowerCase();
            product.style.display = title.includes(value) ? "block" : "none";
        });
    });
});

// ================= USER LOGIN =================
function saveUser(e) {
    e.preventDefault();
    const name = document.querySelector("#signup-form input[type='text']").value;
    localStorage.setItem("username", name);
    alert("Account created successfully!");
    window.location.href = "index.html";
}

function loginUser(e) {
    e.preventDefault();
    const name = localStorage.getItem("username");
    if (name) {
        alert("Welcome back " + name);
        window.location.href = "index.html";
    } else {
        alert("No account found. Please sign up first.");
    }
}

// ================= SHOW USER NAME =================
document.addEventListener("DOMContentLoaded", () => {
    const user = localStorage.getItem("username");
    const loginLink = document.querySelector(".login-link");

    if (user && loginLink) {
        loginLink.innerText = "👋 Hi, " + user;
        loginLink.removeAttribute("href");
    }
});
// ================= LOAD ADMIN PRODUCTS =================
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.querySelector(".product-grid");
    const adminProducts = JSON.parse(localStorage.getItem("products")) || [];

    if (!grid) return;

    adminProducts.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>$${p.price}</p>
                <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
            </div>
        `;
    });
});
