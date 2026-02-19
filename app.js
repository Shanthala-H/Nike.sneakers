console.log("✅ app.js is loaded!");
const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");

const products = [
  {
    id: 1,
    title: "Air Force",
    price: 119,
    colors: [
      {
        code: "black",
        img: "C:/Users/shant/Downloads/air (1).png",
      },
      {
        code: "darkblue",
        img: "C:/Users/shant/Downloads/air2 (1).png",
      },
    ],
  },
  {
    id: 2,
    title: "Air Jordan",
    price: 149,
    colors: [
      {
        code: "lightgray",
        img: "C:/Users/shant/Downloads/jordan.png",
      },
      {
        code: "green",
        img: "C:/Users/shant/Downloads/jordan2.png",
      },
    ],
  },
  {
    id: 3,
    title: "Blazer",
    price: 109,
    colors: [
      {
        code: "lightgray",
        img: "C:/Users/shant/Downloads/blazer (1).png",
      },
      {
        code: "green",
        img: "C:/Users/shant/Downloads/blazer2 (1).png",
      },
    ],
  },
  {
    id: 4,
    title: "Crater",
    price: 129,
    colors: [
      {
        code: "black",
        img: "C:/Users/shant/Downloads/crater.png",
      },
      {
        code: "lightgray",
        img: "C:/Users/shant/Downloads/crater2.png",
      },
    ],
  },
  {
    id: 5,
    title: "Hippie",
    price: 99,
    colors: [
      {
        code: "gray",
        img: "C:/Users/shant/Downloads/hippie.png",
      },
      {
        code: "black",
        img: "C:/Users/shant/Downloads/hippie2.png",
      },
    ],
  },
];

let choosenProduct = products[0];

const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    //change the current slide
    wrapper.style.transform = `translateX(${-100 * index}vw)`;

    //change the choosen product
    choosenProduct = products[index];

    //change texts of currentProduct
    currentProductTitle.textContent = choosenProduct.title;
    currentProductPrice.textContent = "$" + choosenProduct.price;
    currentProductImg.src = choosenProduct.colors[0].img;

    //assing new colors
    currentProductColors.forEach((color, index) => {
      color.style.backgroundColor = choosenProduct.colors[index].code;
    });
  });
});

currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    currentProductImg.src = choosenProduct.colors[index].img;
  });
});

currentProductSizes.forEach((size, index) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((size) => {
      size.style.backgroundColor = "white";
      size.style.color = "black";
    });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

const subscribeBtn = document.querySelector(".fButton");
const subscribeInput = document.querySelector(".fInput");

subscribeBtn.addEventListener("click", () => {
  const email = subscribeInput.value.trim();

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert("❌ Please enter a valid email address.");
    return;
  }
  subscribeInput.classList.remove("invalid");
  alert("✅ Thank you for subscribing with: " + email);
  subscribeInput.value = ""; // clear input after success
});
// --- your product + checkout + subscribe code above ---

// ✅ NEW SEARCH CODE STARTS
const searchInput = document.querySelector(".searchInput");
const searchButton = document.querySelector(".searchButton");
const sliderItems = document.querySelectorAll(".sliderItem");
const productTitle = document.querySelector(".productTitle");

function runSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    alert("❌ Please enter something to search.");
    return;
  }

  let found = false;
  sliderItems.forEach((item, index) => {
    const title = item.querySelector(".sliderTitle").textContent.toLowerCase();

    if (title.includes(query)) {
      document.querySelector(".sliderWrapper").style.transform =
        `translateX(${-100 * index}vw)`;

      productTitle.textContent = products[index].title;
      document.querySelector(".productPrice").textContent = "$" + products[index].price;
      document.querySelector(".productImg").src = products[index].colors[0].img;

      found = true;
    }
  });

  if (!found) {
    alert("⚠️ No product found for: " + query);
  }
}

// Run search when clicking the button
searchButton.addEventListener("click", runSearch);

// Also allow pressing Enter
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    runSearch();
  }
});
// --- your existing product/slider/search code here ---

// ✅ Paste your cart code at the very end:
// --- CART FUNCTIONALITY ---
console.log("✅ app.js is loaded!");
// --- your existing product, slider, search, and subscribe code above ---

// ✅ app.js is loaded
// ✅ Replace old cart code with this new one
// ==== CART FUNCTIONALITY WITH LOCAL STORAGE ====

const addToCartButtons = document.querySelectorAll(".addToCartButton");
const cartCount = document.querySelector(".cartCount");
const openCartBtn = document.querySelector(".openCart");
const closeCartBtn = document.querySelector(".closeCartPage");
const cartOverlay = document.querySelector(".cartOverlay");
const cartSidebar = document.querySelector(".cartSidebar");
const cartItemsList = document.querySelector(".cartPageItems");
const cartTotal = document.querySelector(".cartTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || []; // ✅ Load saved cart

function updateCartUI() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="cartItem">
        <img src="${item.img || 'images/default.jpg'}" class="cartImg" alt="${item.name}">
        <div class="cartInfo">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <div class="quantity">
            <button class="decrease" data-index="${index}">−</button>
            <span>${item.quantity}</span>
            <button class="increase" data-index="${index}">+</button>
          </div>
        </div>
        <button class="remove" data-index="${index}">🗑️</button>
      </div>
    `;
    cartItemsList.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = `₹${total}`;
  const totalCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  cartCount.textContent = totalCount;
  cartCount.style.display = totalCount > 0 ? "inline-block" : "none";

  // ✅ Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== Add to Cart =====
addToCartButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const product = e.target.closest(".productCard, .product");
    const name = product.querySelector("h3, .productTitle").textContent;
    const priceText = product.querySelector("p, .productPrice").textContent.replace(/[^\d]/g, "");
    const price = parseInt(priceText);
    const img = product.querySelector("img").src;

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, img, quantity: 1 });
    }

    updateCartUI();
  });
});

// ===== Update Quantity & Remove =====
cartItemsList.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (e.target.classList.contains("increase")) {
    cart[index].quantity++;
  } else if (e.target.classList.contains("decrease")) {
    cart[index].quantity--;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
  } else if (e.target.classList.contains("remove")) {
    cart.splice(index, 1);
  }
  updateCartUI();
});

// ===== Open / Close Cart Sidebar =====
openCartBtn.addEventListener("click", () => {
  cartOverlay.style.display = "flex";
});

closeCartBtn.addEventListener("click", () => {
  cartOverlay.style.display = "none";
});

cartOverlay.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
  cartSidebar.classList.remove("active");
});
// ✅ CHECKOUT BUTTON HANDLER
const checkoutBtn = document.getElementById("checkoutButton");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("⚠️ Your cart is empty!");
      return;
    }

    saveOrder(cart); // store current cart items into orders
    alert("✅ Purchase successful! Your order has been saved.");
    localStorage.removeItem("cart"); // clear cart
    updateCartUI(); // refresh cart UI
  });
}


// =======================
// CART CHECKOUT
// =======================



  // ----- BUY NOW POPUP -----
document.addEventListener("DOMContentLoaded", () => {
  const buyNowModal = document.getElementById("buyNowModal");
  const closeBuyNowBtn = document.querySelector(".closeBuyNow");

  const mainBuyNow = document.getElementById("mainBuyNow");

  

  // ✅ Open modal
  if (mainBuyNowBtn) {
    mainBuyNowBtn.addEventListener("click", () => {
      buyNowModal.classList.remove("hidden");
    });
  }

  // Close modal when close (×) is clicked
  if (closeBuyNowBtn) {
    closeBuyNowBtn.addEventListener("click", () => {
      buyNowModal.classList.add("hidden");
    });
  }
  // ✅ Optional: click outside to close
  buyNowModal.addEventListener("click", (e) => {
    if (e.target === buyNowModal) {
      buyNowModal.classList.add("hidden");
    }
  });
});


// ----- BUY NOW FORM -----
const buyNowForm = document.getElementById('buyNowForm');
buyNowForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('fullName').value.trim();
  const address = document.getElementById('address').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const payment = document.getElementById('paymentMode').value;

  if (!name || !address || !phone || !payment) {
    alert("⚠️ Please fill out all fields!");
    return;
  }

  alert("✅ Payment confirmed! Thank you for shopping with Nike.");
   // ✅ Save this order
  saveOrder(cart);
  localStorage.removeItem("cart"); // optional: clear cart after checkout
  updateCartUI(); // update cart display to empty

  buyNowModal.classList.add('hidden');
  buyNowForm.reset();
});
// =========================
// 🛍️ MY ORDERS FUNCTIONALITY
// =========================

// Function to save orders
function saveOrder(items) {
  const existing = JSON.parse(localStorage.getItem("orders")) || [];
  const newOrder = {
    id: Date.now(),
    date: new Date().toLocaleString(),
    items,
  };
  existing.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(existing));
}
function showOrders() {
  const ordersOverlay = document.getElementById("ordersOverlay");
  const ordersList = document.querySelector(".ordersList");
  ordersList.innerHTML = ""; // clear existing list

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    ordersList.innerHTML = "<p>No orders yet.</p>";
  } else {
    orders.forEach(order => {
      const orderCard = document.createElement("div");
      orderCard.classList.add("orderCard");
      orderCard.innerHTML = `
        <h3>Order #${order.id}</h3>
        <p class="orderDate">${order.date}</p>
        <div class="orderItems">
          ${order.items.map(item => `
            <div class="orderItem">
              <img src="${item.img}" alt="${item.name}">
              <p>${item.name} × ${item.quantity} — ₹${item.price * item.quantity}</p>
            </div>
          `).join("")}
        </div>
      `;
      ordersList.appendChild(orderCard);
    });
  }

  ordersOverlay.classList.add("show");
}



// Open/Close Orders
document.querySelector(".openOrders").addEventListener("click", showOrders);
document.querySelector(".closeOrders").addEventListener("click", () => {
  document.getElementById("ordersOverlay").style.display = "none";
});

