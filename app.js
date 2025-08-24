// Pizzeria Website Interactive JavaScript

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // NAVIGATION & HEADER FUNCTIONALITY
  // ========================================

  // Mobile menu toggle (if you add a hamburger menu)
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navMenu = document.querySelector(".navbar ul");

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      this.classList.toggle("active");
    });
  }

  // Smooth scroll for navigation links
  const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Header scroll effect
  const header = document.querySelector(".header");
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Hide/show header on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }

    lastScrollY = currentScrollY;
  });

  // ========================================
  // PIZZA MENU FUNCTIONALITY
  // ========================================

  // Sample pizza data (you can replace with actual data or API)
  const pizzasData = {
    all: [
      {
        id: 1,
        name: "Margherita",
        description: "Fresh tomatoes, mozzarella, basil",
        price: 12.99,
        image: "margherita.jpg",
        category: "vegetarian",
        ingredients: ["tomatoes", "mozzarella", "basil"],
      },
      {
        id: 2,
        name: "Pepperoni",
        description: "Pepperoni, mozzarella, tomato sauce",
        price: 15.99,
        image: "pepperoni.jpg",
        category: "meat",
        ingredients: ["pepperoni", "mozzarella", "tomato sauce"],
      },
      {
        id: 3,
        name: "Hawaiian",
        description: "Ham, pineapple, mozzarella",
        price: 14.99,
        image: "hawaiian.jpg",
        category: "meat",
        ingredients: ["ham", "pineapple", "mozzarella"],
      },
      {
        id: 4,
        name: "Veggie Supreme",
        description: "Peppers, mushrooms, olives, onions",
        price: 13.99,
        image: "veggie.jpg",
        category: "vegetarian",
        ingredients: ["peppers", "mushrooms", "olives", "onions"],
      },
      {
        id: 5,
        name: "Meat Lovers",
        description: "Pepperoni, sausage, bacon, ham",
        price: 18.99,
        image: "meat-lovers.jpg",
        category: "meat",
        ingredients: ["pepperoni", "sausage", "bacon", "ham"],
      },
      {
        id: 6,
        name: "Four Cheese",
        description: "Mozzarella, cheddar, parmesan, goat cheese",
        price: 16.99,
        image: "four-cheese.jpg",
        category: "vegetarian",
        ingredients: ["mozzarella", "cheddar", "parmesan", "goat cheese"],
      },
    ],
  };

  // Initialize menu
  let currentCategory = "all";
  let cart = JSON.parse(localStorage.getItem("pizzaCart")) || [];

  // Filter functionality
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      // Get category and filter pizzas
      currentCategory = this.dataset.category || "all";
      filterPizzas(currentCategory);
    });
  });

  // Filter pizzas by category
  function filterPizzas(category) {
    const pizzaCards = document.querySelectorAll(".pizza-card");

    pizzaCards.forEach((card) => {
      const cardCategory = card.dataset.category;

      if (category === "all" || cardCategory === category) {
        card.style.display = "block";
        card.style.animation = "fadeInUp 0.5s ease forwards";
      } else {
        card.style.display = "none";
      }
    });
  }

  // ========================================
  // PIZZA CARD INTERACTIONS
  // ========================================

  // Size selection
  const sizeOptions = document.querySelectorAll(".size-option");
  sizeOptions.forEach((option) => {
    option.addEventListener("click", function () {
      // Remove active class from siblings
      const siblings = this.parentElement.querySelectorAll(".size-option");
      siblings.forEach((sibling) => sibling.classList.remove("active"));

      // Add active class to clicked option
      this.classList.add("active");

      // Update price based on size
      updatePizzaPrice(this);
    });
  });

  // Update pizza price based on size
  function updatePizzaPrice(sizeElement) {
    const pizzaCard = sizeElement.closest(".pizza-card");
    const basePrice = parseFloat(pizzaCard.dataset.basePrice);
    const sizeMultiplier = parseFloat(sizeElement.dataset.multiplier) || 1;
    const newPrice = (basePrice * sizeMultiplier).toFixed(2);

    const priceElement = pizzaCard.querySelector(".price");
    if (priceElement) {
      priceElement.innerHTML = `$${newPrice}<sup>99</sup>`;
    }
  }

  // Quantity controls
  const qtyBtns = document.querySelectorAll(".qty-btn");
  qtyBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const isIncrease = this.classList.contains("increase");
      const quantityElement = this.parentElement.querySelector(".quantity");
      let currentQty = parseInt(quantityElement.textContent);

      if (isIncrease) {
        currentQty++;
      } else {
        currentQty = Math.max(1, currentQty - 1);
      }

      quantityElement.textContent = currentQty;
    });
  });

  // Ingredients toggle
  const ingredientsButtons = document.querySelectorAll(".ingredients-btn");
  ingredientsButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const pizzaCard = this.closest(".pizza-card");
      showIngredientsModal(pizzaCard);
    });
  });

  // Show ingredients modal
  function showIngredientsModal(pizzaCard) {
    const pizzaName = pizzaCard.querySelector(".pizza-title").textContent;
    const pizzaId = pizzaCard.dataset.pizzaId;
    const pizza = pizzasData.all.find((p) => p.id == pizzaId);

    if (pizza) {
      const modal = createModal({
        title: `${pizzaName} Ingredients`,
        content: `
                    <ul style="list-style: disc; padding-left: 20px; color: #333;">
                        ${pizza.ingredients
                          .map(
                            (ingredient) =>
                              `<li style="margin: 5px 0; text-transform: capitalize;">${ingredient}</li>`
                          )
                          .join("")}
                    </ul>
                `,
        showCloseButton: true,
      });

      document.body.appendChild(modal);
    }
  }

  // ========================================
  // CART FUNCTIONALITY
  // ========================================

  // Add to cart
  const orderButtons = document.querySelectorAll(".order-btn");
  orderButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const pizzaCard = this.closest(".pizza-card");
      addToCart(pizzaCard);
    });
  });

  function addToCart(pizzaCard) {
    const pizzaId = pizzaCard.dataset.pizzaId;
    const pizzaName = pizzaCard.querySelector(".pizza-title").textContent;
    const price = parseFloat(
      pizzaCard.querySelector(".price").textContent.replace("$", "")
    );
    const quantity = parseInt(pizzaCard.querySelector(".quantity").textContent);
    const activeSize = pizzaCard.querySelector(".size-option.active");
    const size = activeSize ? activeSize.textContent : "M";

    const cartItem = {
      id: pizzaId,
      name: pizzaName,
      price: price,
      quantity: quantity,
      size: size,
      total: price * quantity,
    };

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(
      (item) => item.id === pizzaId && item.size === size
    );

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += quantity;
      cart[existingItemIndex].total =
        cart[existingItemIndex].price * cart[existingItemIndex].quantity;
    } else {
      cart.push(cartItem);
    }

    // Save to localStorage
    localStorage.setItem("pizzaCart", JSON.stringify(cart));

    // Update cart UI
    updateCartUI();

    // Show success message
    showNotification(`${pizzaName} (${size}) added to cart!`, "success");

    // Reset quantity to 1
    pizzaCard.querySelector(".quantity").textContent = "1";
  }

  // Update cart UI
  function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

    // Update cart button
    const cartButton = document.querySelector(".btn-cart");
    if (cartButton) {
      cartButton.textContent = `Cart (${cartCount})`;
    }

    // You can add more cart UI updates here
  }

  // Cart button click
  const cartButton = document.querySelector(".btn-cart");
  if (cartButton) {
    cartButton.addEventListener("click", function () {
      showCartModal();
    });
  }

  // Show cart modal
  function showCartModal() {
    if (cart.length === 0) {
      showNotification("Your cart is empty!", "info");
      return;
    }

    const cartHTML = `
            <div class="cart-items">
                ${cart
                  .map(
                    (item) => `
                    <div class="cart-item" data-id="${item.id}" data-size="${
                      item.size
                    }">
                        <div class="item-details">
                            <h4>${item.name} (${item.size})</h4>
                            <p>$${item.price} x ${
                      item.quantity
                    } = $${item.total.toFixed(2)}</p>
                        </div>
                        <button class="remove-item" onclick="removeFromCart('${
                          item.id
                        }', '${item.size}')">×</button>
                    </div>
                `
                  )
                  .join("")}
            </div>
            <div class="cart-total">
                <h3>Total: $${cart
                  .reduce((sum, item) => sum + item.total, 0)
                  .toFixed(2)}</h3>
            </div>
            <div class="cart-actions">
                <button class="checkout-btn" onclick="checkout()">Checkout</button>
                <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
            </div>
        `;

    const modal = createModal({
      title: "Your Cart",
      content: cartHTML,
      showCloseButton: true,
      customClass: "cart-modal",
    });

    document.body.appendChild(modal);
  }

  // Remove from cart
  window.removeFromCart = function (id, size) {
    cart = cart.filter((item) => !(item.id === id && item.size === size));
    localStorage.setItem("pizzaCart", JSON.stringify(cart));
    updateCartUI();

    // Remove modal and show updated cart
    const modal = document.querySelector(".modal");
    if (modal) {
      modal.remove();
      if (cart.length > 0) {
        showCartModal();
      }
    }

    showNotification("Item removed from cart!", "success");
  };

  // Clear cart
  window.clearCart = function () {
    cart = [];
    localStorage.removeItem("pizzaCart");
    updateCartUI();

    const modal = document.querySelector(".modal");
    if (modal) {
      modal.remove();
    }

    showNotification("Cart cleared!", "success");
  };

  // Checkout
  window.checkout = function () {
    if (cart.length === 0) {
      showNotification("Your cart is empty!", "error");
      return;
    }

    // Simulate checkout process
    const total = cart.reduce((sum, item) => sum + item.total, 0);

    showNotification(
      `Order placed! Total: $${total.toFixed(2)}. Thank you!`,
      "success"
    );

    // Clear cart after successful checkout
    clearCart();
  };

  // ========================================
  // GRID SECTION INTERACTIONS
  // ========================================

  const gridItems = document.querySelectorAll(".grid-item");
  gridItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)";
      this.style.boxShadow = "0 15px 35px rgba(255, 107, 53, 0.3)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
      this.style.boxShadow = "none";
    });

    // Handle grid item clicks
    item.addEventListener("click", function () {
      const sectionType = this.classList[1]; // Get second class name
      handleGridItemClick(sectionType);
    });
  });

  function handleGridItemClick(sectionType) {
    const actions = {
      "how-cooking": () =>
        showModal(
          "How We Cook",
          "Learn about our traditional pizza-making process..."
        ),
      "our-blog": () =>
        showModal(
          "Our Blog",
          "Read the latest news and recipes from our kitchen..."
        ),
      "kitchen-tour": () =>
        showModal(
          "Kitchen Tour",
          "Take a virtual tour of our kitchen facilities..."
        ),
      instagram: () =>
        window.open("https://instagram.com/yourpizzeria", "_blank"),
      "choose-us": () =>
        showModal(
          "Why Choose Us?",
          "Discover what makes our pizzeria special..."
        ),
    };

    if (actions[sectionType]) {
      actions[sectionType]();
    }
  }

  // ========================================
  // UTILITY FUNCTIONS
  // ========================================

  // Create modal
  function createModal({
    title,
    content,
    showCloseButton = true,
    customClass = "",
  }) {
    const modal = document.createElement("div");
    modal.className = `modal ${customClass}`;
    modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>${title}</h2>
                        ${
                          showCloseButton
                            ? '<button class="modal-close">&times;</button>'
                            : ""
                        }
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                </div>
            </div>
        `;

    // Add modal styles
    const modalStyles = `
            <style>
                .modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease;
                }
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .modal-content {
                    background: white;
                    border-radius: 15px;
                    max-width: 500px;
                    width: 90%;
                    max-height: 80%;
                    overflow-y: auto;
                    position: relative;
                }
                .modal-header {
                    padding: 20px 25px;
                    border-bottom: 1px solid #eee;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .modal-header h2 {
                    margin: 0;
                    color: #333;
                }
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #999;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .modal-body {
                    padding: 25px;
                    color: #333;
                }
                .cart-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 15px 0;
                    border-bottom: 1px solid #eee;
                }
                .cart-total {
                    text-align: center;
                    margin: 20px 0;
                }
                .cart-actions {
                    display: flex;
                    gap: 10px;
                    justify-content: center;
                }
                .checkout-btn, .clear-cart-btn {
                    padding: 12px 24px;
                    border: none;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: bold;
                }
                .checkout-btn {
                    background: linear-gradient(135deg, #ff7a00, #ff9500);
                    color: white;
                }
                .clear-cart-btn {
                    background: #dc3545;
                    color: white;
                }
                .remove-item {
                    background: #dc3545;
                    color: white;
                    border: none;
                    width: 25px;
                    height: 25px;
                    border-radius: 50%;
                    cursor: pointer;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            </style>
        `;

    if (!document.querySelector("#modal-styles")) {
      const styleElement = document.createElement("div");
      styleElement.id = "modal-styles";
      styleElement.innerHTML = modalStyles;
      document.head.appendChild(styleElement);
    }

    // Close modal functionality
    const closeBtn = modal.querySelector(".modal-close");
    const overlay = modal.querySelector(".modal-overlay");

    if (closeBtn) {
      closeBtn.addEventListener("click", () => modal.remove());
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        modal.remove();
      }
    });

    // Close with Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.querySelector(".modal")) {
        modal.remove();
      }
    });

    return modal;
  }

  // Simple modal (backward compatibility)
  function showModal(title, content) {
    const modal = createModal({ title, content });
    document.body.appendChild(modal);
  }

  // Show notification
  function showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add notification styles
    const notificationStyles = `
            <style>
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 15px 25px;
                    border-radius: 8px;
                    color: white;
                    font-weight: bold;
                    z-index: 2000;
                    animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s forwards;
                    max-width: 350px;
                }
                .notification.success {
                    background: linear-gradient(135deg, #28a745, #20c997);
                }
                .notification.error {
                    background: linear-gradient(135deg, #dc3545, #e74c3c);
                }
                .notification.info {
                    background: linear-gradient(135deg, #17a2b8, #20c997);
                }
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            </style>
        `;

    if (!document.querySelector("#notification-styles")) {
      const styleElement = document.createElement("div");
      styleElement.id = "notification-styles";
      styleElement.innerHTML = notificationStyles;
      document.head.appendChild(styleElement);
    }

    document.body.appendChild(notification);

    // Remove notification after animation
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 3000);
  }

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease forwards";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll(
    ".pizza-card, .grid-item, .menu-title"
  );
  animateElements.forEach((el) => observer.observe(el));

  // Add fadeInUp animation
  const animationStyles = `
        <style>
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        </style>
    `;

  if (!document.querySelector("#animation-styles")) {
    const styleElement = document.createElement("div");
    styleElement.id = "animation-styles";
    styleElement.innerHTML = animationStyles;
    document.head.appendChild(styleElement);
  }

  // Initialize cart UI on page load
  updateCartUI();

  // Initialize first filter as active
  const firstFilterBtn = document.querySelector(".filter-btn");
  if (firstFilterBtn && !document.querySelector(".filter-btn.active")) {
    firstFilterBtn.classList.add("active");
  }

  console.log("🍕 Pizzeria website JavaScript loaded successfully!");
});

// ========================================
// ADDITIONAL FEATURES
// ========================================

// Lazy loading for images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// Service Worker for offline functionality (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => console.log("SW registered"))
      .catch((error) => console.log("SW registration failed"));
  });
}
