// ==========================
// BAKERY CART.JS
// ==========================

// Grab cart from localStorage or start fresh
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// ADD TO CART
// ==========================
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name");
    const price = Number(button.getAttribute("data-price"));
    
    // Make sure the product image exists
    const parentItem = button.closest(".item");
    const img = parentItem.querySelector("img").getAttribute("src");

    // Check if the item is already in the cart
    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1,
        img: img
      });
    }

    // Save cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart display
    renderCart();
  });
});

// ==========================
// RENDER CART
// ==========================
function renderCart() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");

  cartItemsContainer.innerHTML = "";
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty 🍩</p>`;
  } else {
    cart.forEach((item, index) => {
      total += Number(item.price) * Number(item.quantity);
      count += Number(item.quantity);

      cartItemsContainer.innerHTML += `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>₦${item.price}</span>
            <span>Qty: ${item.quantity}</span>
            <button class="remove-item" data-index="${index}">✖</button>
          </div>
        </div>
      `;
    });
  }

  // Update totals
  cartCount.textContent = count;
  cartTotalEl.textContent = total;

  // Remove items
  const removeBtns = document.querySelectorAll(".remove-item");
  removeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.getAttribute("data-index");
      cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });

  // Checkout button
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      localStorage.setItem("checkoutCart", JSON.stringify(cart));
      localStorage.setItem("checkoutTotal", total);
      window.location.href = "checkout.html";
    };
  }
}

// ==========================
// CART SIDEBAR TOGGLE
// ==========================
const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");

cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("active");
});

// ==========================
// INITIAL RENDER
// ==========================
renderCart();
