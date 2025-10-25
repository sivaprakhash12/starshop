    const product = [
      { id: 1, name: "Smartphone", price: 120000, category: "phones", img: "smartphone.jpg" },
      { id: 2, name: "Headphones", price: 1500, category: "electronics", img: "headphone.jpg" },
      { id: 3, name: "Shoes", price: 2200, category: "appliances", img: "shoes.jpg" },
      { id: 4, name: "Backpack", price: 900, category: "appliances", img: "backback.jpg" },
      { id: 5, name: "Smartwatch", price: 3500, category: "electronics", img: "smartwatch.jpg" },
      { id: 6, name: "Laptop", price: 55000, category: "electronics", img: "laptop.jpg" },
      { id: 7, name: "Refrigerator", price: 18000, category: "appliances", img: "ref.jpg" },
      { id: 8, name: "Microwave Oven", price: 8000, category: "appliances", img: "ovean.jpg" },
      { id: 9, name: "Tablet", price: 15000, category: "electronics", img: "tablet.jpg" },
      { id: 10, name: "Gaming Console", price: 40000, category: "electronics", img: "gaming.jpg" }
    ];

    let = [];

    function displayProducts(list) {
      const productList = document.getElementById("product-list");
      productList.innerHTML = "";
      list.forEach(p => {
        productList.innerHTML += `
          <div class="product">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        `;
      });
    }

    function filterCategory(cat) {
      const filtered = products.filter(p => p.category === cat);
      displayProducts(filtered);
    }

    function addToCart(id) {
      const product = products.find(p => p.id === id);
      cart.push(product);
      updateCart();
    }

    function updateCart() {
      const cartItems = document.getElementById("cart-items");
      const cartCount = document.getElementById("cart-count");
      const cartTotal = document.getElementById("cart-total");
      cartItems.innerHTML = "";
      let total = 0;

      cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
          <div class="cart-item">
            <span>${item.name} - ₹${item.price}</span>
            <button onclick="removeFromCart(${index})">X</button>
          </div>
        `
      });

      cartCount.textContent = cart.length;
      cartTotal.textContent = total;
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      updateCart();
    }

    function toggleCart() {
      const cartDiv = document.getElementById("cart");
      cartDiv.style.display = cartDiv.style.display === "block" ? "none" : "block";
    }

    function searchProducts() {
      const query = document.getElementById("search").value.toLowerCase();
      const filtered = products.filter(p => p.name.toLowerCase().includes(query));
      displayProducts(filtered);
    }
    // Sample products
let products = [
  { id: 1, name: "iPhone 14", price: 70000, category: "phones" },
  { id: 2, name: "Samsung Galaxy", price: 55000, category: "phones" },
  { id: 3, name: "Washing Machine", price: 25000, category: "appliances" },
  { id: 4, name: "Microwave Oven", price: 12000, category: "appliances" },
  { id: 5, name: "Smart TV", price: 40000, category: "electronics" },
];

let cart = [];

// Display Products
function displayProducts(list) {
  let container = document.getElementById("product-list");
  container.innerHTML = "";

  list.forEach(p => {
    let div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>Price: ₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
      <button class="buy-now" onclick="buyNow(${p.id})">Buy Now</button>
    `;
    container.appendChild(div);
  });
}

// Add to Cart
function addToCart(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Buy Now
function buyNow(id) {
  let product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
  alert(`You bought ${product.name} for ₹${product.price}`);
}

// Update Cart
function updateCart() {
  let cartItems = document.getElementById("cart-items");
  let cartCount = document.getElementById("cart-count");
  let cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `${item.name} - ₹${item.price} 
      <button onclick="removeFromCart(${index})">❌</button>`;
    cartItems.appendChild(div);
    total += item.price;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}
function toggleCart() {
  document.getElementById("cart").classList.toggle("show");
}
function filterCategory(cat) {
  let filtered = products.filter(p => p.category === cat);
  displayProducts(filtered);
}

function searchProducts() {
  let keyword = document.getElementById("search").value.toLowerCase();
  let filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  displayProducts(filtered);
}

displayProducts(products);


    
