
const products = [
    {
        id: 1,
        name: "Smart Phone",
        category: "Electronics",
        price: 15000,
        image: "https://placehold.co/300x200?text=Smart+Phone"
    },
    {
        id: 2,
        name: "Headphones",
        category: "Electronics",
        price: 2000,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 2500,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 4,
        name: "Wrist Watch",
        category: "Fashion",
        price: 1800,
        image: "https://placehold.co/300x200?text=Watch"
    },
    {
        id: 5,
        name: "Table Lamp",
        category: "Home",
        price: 1200,
        image: "https://placehold.co/300x200?text=Lamp"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 3000,
        image: "https://placehold.co/300x200?text=Speaker"
    }
];

let cart = [];
let viewedProducts = [];

function displayProducts(list, elementId) {
    const container = document.getElementById(elementId);

    container.innerHTML = "";

    list.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="viewProduct(${product.id})">
                    View Product
                </button>
            </div>
        `;
    });
}

// Display all products
function loadProducts() {
    displayProducts(products, "productList");
    displayRecommendations();
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);

    cart.push(product);

    document.getElementById("cartCount").innerText = cart.length;

    showCart();

    alert(product.name + " added to cart!");
}

// Display cart
function showCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

// Remove item from cart
function removeItem(index) {
    cart.splice(index, 1);

    document.getElementById("cartCount").innerText = cart.length;

    showCart();
}

// Search products
function searchProducts() {
    const search = document
        .getElementById("search")
        .value.toLowerCase();

    const result = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    displayProducts(result, "productList");
}

// Filter by category
function filterProducts() {
    const category = document.getElementById("category").value;

    const result = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(result, "productList");
}

// Track viewed products
function viewProduct(id) {
    if (!viewedProducts.includes(id)) {
        viewedProducts.push(id);
    }

    displayRecommendations();

    alert("Product viewed successfully!");
}

// Recommendation algorithm
function displayRecommendations() {
    let recommended = [];

    if (viewedProducts.length === 0) {
        recommended = products.slice(0, 4);
    } else {
        const viewedCategories = viewedProducts.map(id =>
            products.find(p => p.id === id).category
        );

        recommended = products.filter(product =>
            viewedCategories.includes(product.category) &&
            !viewedProducts.includes(product.id)
        );

        if (recommended.length === 0) {
            recommended = products.filter(p =>
                !viewedProducts.includes(p.id)
            );
        }
    }

    displayProducts(
        recommended.slice(0, 4),
        "recommendations"
    );
}

// Scroll to products
function scrollToProducts() {
    document.getElementById("shop").scrollIntoView({
        behavior: "smooth"
    });
}

// Start application
loadProducts();
showCart();
