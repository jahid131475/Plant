// Product database for dynamic modal display
const productsData = {
  snake_plant: {
    id: "snake_plant",
    title: "Laurentii Snake Plant",
    category: "Sansevieria",
    price: "$29.99",
    description: "Perfect for beginners. Thrives on neglect, cleans indoor air, and survives in low light environments. Requires watering only when soil is completely dry (about once a month).",
    images: [
      "product_snake_plant.png",
      "product_pothos.png",
      "product_fiddle_leaf.png"
    ],
    comments: [
      "🌿 Such an easy plant to keep alive! Highly recommended.",
      "📦 Arrived in perfect condition and very well packaged.",
      "✨ Perfect for my dark bedroom corner. It looks beautiful!"
    ],
    sunlight: "low",
    petFriendly: "no",
    watering: "low"
  },
  pothos: {
    id: "pothos",
    title: "Golden Pothos",
    category: "Epipremnum",
    price: "$24.99",
    description: "Features beautiful cascading green-and-gold vines. Extremely resilient and super easy to propagate. Grows fast in bright, indirect light but tolerates low light.",
    images: [
      "product_pothos.png",
      "product_snake_plant.png",
      "product_fiddle_leaf.png"
    ],
    comments: [
      "💚 The trailing vines look absolutely gorgeous on my bookshelf!",
      "✂️ Very easy to propagate in water. I already made 3 new plant babies!",
      "🌱 Fast grower, loves the morning sun."
    ],
    sunlight: "medium",
    petFriendly: "no",
    watering: "medium"
  },
  fiddle_leaf: {
    id: "fiddle_leaf",
    title: "Fiddle Leaf Fig",
    category: "Ficus",
    price: "$45.00",
    description: "A stunning statement plant with broad, fiddle-shaped leaves. Prefers bright, indirect sunlight, moderate humidity, and a consistent watering schedule.",
    images: [
      "product_fiddle_leaf.png",
      "product_pothos.png",
      "product_snake_plant.png"
    ],
    comments: [
      "🏡 It's huge and beautiful! A real statement piece in our living room.",
      "⚠️ A bit dramatic with watering, but totally worth it once you find the spot.",
      "☀️ Needs good indirect light. Moved it to the window and a new leaf sprouted!"
    ],
    sunlight: "high",
    petFriendly: "no",
    watering: "medium"
  },
  monstera: {
    id: "monstera",
    title: "Monstera Deliciosa",
    category: "Philodendron",
    price: "$39.99",
    description: "Known for its iconic leaf fenestrations. Thrives in warm, humid conditions with bright indirect light. Water when the top few inches of soil are dry.",
    images: [
      "product_monstera.png",
      "product_fiddle_leaf.png",
      "product_pothos.png"
    ],
    comments: [
      "🌿 Grew two huge new leaves with fenestrations within three weeks!",
      "💚 Truly the king of indoor plants. Looks extremely majestic.",
      "📦 Packaging was top notch. Safe delivery!"
    ],
    sunlight: "medium",
    petFriendly: "no",
    watering: "medium"
  },
  spider_plant: {
    id: "spider_plant",
    title: "Vibrant Spider Plant",
    category: "Chlorophytum",
    price: "$19.99",
    description: "One of the most adaptable and easy-to-grow houseplants. Produces spider-like plantlets that cascade from the mother plant. Highly pet-friendly and air-purifying.",
    images: [
      "product_pothos.png",
      "product_snake_plant.png",
      "product_fiddle_leaf.png"
    ],
    comments: [
      "🐱 Safe for cats, and they love playing with the dangling leaves!",
      "🌱 Extremely easy to propagate, I already have 5 small offsets growing.",
      "✨ A nice bright green touch for my desk."
    ],
    sunlight: "medium",
    petFriendly: "yes",
    watering: "medium"
  },
  zz_plant: {
    id: "zz_plant",
    title: "Emerald ZZ Plant",
    category: "Zamioculcas",
    price: "$27.99",
    description: "Features glossy, deep green leaves that reflect light. Drought tolerant and does exceptionally well in windowless rooms, offices, and low-light environments.",
    images: [
      "product_snake_plant.png",
      "product_fiddle_leaf.png",
      "product_pothos.png"
    ],
    comments: [
      "🏢 Great office plant. Literally requires no attention.",
      "💎 The shiny leaves almost look fake. It is a stunning plant.",
      "💧 I forgot to water it for 2 months and it's still thriving!"
    ],
    sunlight: "low",
    petFriendly: "no",
    watering: "low"
  },
  aloe_vera: {
    id: "aloe_vera",
    title: "Medicinal Aloe Vera",
    category: "Succulent",
    price: "$14.99",
    description: "A famous succulent known for its soothing gel. Loves bright sunlight and needs very little water. Perfect for dry, sunny windowsills.",
    images: [
      "product_pothos.png",
      "product_snake_plant.png",
      "product_monstera.png"
    ],
    comments: [
      "☀️ Loves the hot sun in my south-facing window.",
      "🩹 Used the gel on a minor burn, worked like magic!",
      "🌵 Do not overwater! I water once every 3 weeks."
    ],
    sunlight: "high",
    petFriendly: "yes",
    watering: "low"
  }
};

// Application State (Synced with localStorage)
let currentProductId = null;
let cartList = JSON.parse(localStorage.getItem("plant_cart")) || [];
let wishlistList = JSON.parse(localStorage.getItem("plant_wishlist")) || [];
let currentUser = JSON.parse(localStorage.getItem("plant_user")) || null;

// Save state helper functions
function saveCartToStorage() {
  localStorage.setItem("plant_cart", JSON.stringify(cartList));
}

function saveWishlistToStorage() {
  localStorage.setItem("plant_wishlist", JSON.stringify(wishlistList));
}

// ==========================================
// 1. PRODUCT DETAIL MODAL CONTROLS
// ==========================================

function openProductDetail(productId) {
  currentProductId = productId;
  const product = productsData[productId];
  
  if (!product) return;

  // Set standard details
  document.getElementById("modalProductTitle").textContent = product.title;
  document.getElementById("modalProductCategory").textContent = product.category;
  document.getElementById("modalProductPrice").textContent = product.price;
  document.getElementById("modalProductDesc").textContent = product.description;
  
  // Set main product image
  const mainImg = document.getElementById("modalProductImg");
  mainImg.src = product.images[0];
  mainImg.alt = product.title;

  // Set quantity back to 1
  document.getElementById("modalProductQty").value = 1;

  // Load thumbnails
  const thumbnailsContainer = document.getElementById("modalThumbnails");
  thumbnailsContainer.innerHTML = "";
  
  product.images.forEach((imgSrc, index) => {
    const thumb = document.createElement("img");
    thumb.src = imgSrc;
    thumb.alt = `${product.title} view ${index + 1}`;
    thumb.classList.add("modal-thumbnail");
    if (index === 0) thumb.classList.add("active");
    
    // Thumbnail click handler
    thumb.addEventListener("click", function() {
      mainImg.src = imgSrc;
      const activeThumbs = thumbnailsContainer.getElementsByClassName("modal-thumbnail");
      for (let t of activeThumbs) {
        t.classList.remove("active");
      }
      thumb.classList.add("active");
    });
    
    thumbnailsContainer.appendChild(thumb);
  });

  // Load comments
  renderComments();

  // Trigger Bootstrap Modal
  const modalElement = document.getElementById("productDetailModal");
  const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
  modal.show();
}

function renderComments() {
  const commentsContainer = document.getElementById("modalProductComments");
  commentsContainer.innerHTML = "";
  
  const product = productsData[currentProductId];
  if (!product || !product.comments || product.comments.length === 0) {
    commentsContainer.innerHTML = `<div class="text-muted text-center py-2" style="font-size: 0.85rem;">No reviews yet. Be the first to add one!</div>`;
    return;
  }
  
  product.comments.forEach(comment => {
    const bubble = document.createElement("div");
    bubble.classList.add("comment-bubble");
    bubble.textContent = comment;
    commentsContainer.appendChild(bubble);
  });

  commentsContainer.scrollTop = commentsContainer.scrollHeight;
}

function submitComment() {
  const inputElement = document.getElementById("modalNewComment");
  const commentText = inputElement.value.trim();
  
  if (!commentText || !currentProductId) return;

  const userDisplayName = currentUser ? currentUser.name : "Guest";
  productsData[currentProductId].comments.push(`👤 ${userDisplayName}: ${commentText}`);
  inputElement.value = "";
  renderComments();
}

function incrementQty() {
  const qtyInput = document.getElementById("modalProductQty");
  let currentVal = parseInt(qtyInput.value) || 1;
  qtyInput.value = currentVal + 1;
}

// Global dec qty
window.decrementQty = function() {
  const qtyInput = document.getElementById("modalProductQty");
  let currentVal = parseInt(qtyInput.value) || 1;
  if (currentVal > 1) {
    qtyInput.value = currentVal - 1;
  }
};

window.incrementQty = function() {
  const qtyInput = document.getElementById("modalProductQty");
  let currentVal = parseInt(qtyInput.value) || 1;
  qtyInput.value = currentVal + 1;
};

// ==========================================
// 2. SHOPPING CART LOGIC
// ==========================================

function addToCart() {
  const qty = parseInt(document.getElementById("modalProductQty").value) || 1;
  const product = productsData[currentProductId];
  
  if (!product) return;

  const existingIndex = cartList.findIndex(item => item.id === currentProductId);
  if (existingIndex > -1) {
    cartList[existingIndex].qty += qty;
  } else {
    cartList.push({
      id: currentProductId,
      title: product.title,
      price: parseFloat(product.price.replace("$", "")),
      img: product.images[0],
      qty: qty
    });
  }

  saveCartToStorage();

  // Close Product Modal
  const modalElement = document.getElementById("productDetailModal");
  const modal = bootstrap.Modal.getInstance(modalElement);
  if (modal) modal.hide();

  // Update Cart Drawer View
  updateCartUI();

  // Open Cart Offcanvas automatically
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  const cartOffcanvas = bootstrap.Offcanvas.getInstance(cartOffcanvasEl) || new bootstrap.Offcanvas(cartOffcanvasEl);
  cartOffcanvas.show();
}

function updateCartUI() {
  const cartItemsList = document.getElementById("cartItemsList");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const cartFooterSection = document.getElementById("cartFooterSection");
  const cartBadgeCount = document.getElementById("cartBadgeCount");
  
  if (!cartItemsList) return; // Not on page with cart UI
  
  cartItemsList.innerHTML = "";

  if (cartList.length === 0) {
    cartItemsList.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="bi bi-cart3 display-3 d-block mb-3 text-secondary" style="opacity: 0.5;"></i>
        Your shopping cart is empty.
      </div>
    `;
    if (cartFooterSection) cartFooterSection.style.display = "none";
    if (cartBadgeCount) cartBadgeCount.style.display = "none";
    return;
  }

  // Calculate sum and populate item cards
  let totalSum = 0;
  let totalQty = 0;
  
  cartList.forEach(item => {
    totalSum += item.price * item.qty;
    totalQty += item.qty;

    const card = document.createElement("div");
    card.className = "cart-item-card d-flex align-items-center justify-content-between p-2 mb-2 bg-white rounded-3 border";
    card.style.gap = "10px";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" class="cart-item-img" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
      <div class="cart-item-info flex-grow-1 text-start">
        <h6 class="cart-item-title mb-0 fw-semibold" style="font-size: 0.9rem;">${item.title}</h6>
        <span class="cart-item-price text-muted" style="font-size: 0.8rem;">$${item.price.toFixed(2)} x ${item.qty}</span>
      </div>
      <button class="cart-item-remove btn btn-link text-danger p-0" onclick="removeCartItem('${item.id}')" title="Remove plant" style="font-size: 1.1rem;">
        <i class="bi bi-trash"></i>
      </button>
    `;
    cartItemsList.appendChild(card);
  });

  // Update total metrics
  if (cartSubtotal) cartSubtotal.textContent = `$${totalSum.toFixed(2)}`;
  if (cartFooterSection) cartFooterSection.style.display = "block";

  // Update Badge count
  if (cartBadgeCount) {
    cartBadgeCount.textContent = totalQty;
    cartBadgeCount.style.display = "inline-block";
  }
}

function removeCartItem(productId) {
  cartList = cartList.filter(item => item.id !== productId);
  saveCartToStorage();
  updateCartUI();
}

function triggerCartCheckout() {
  if (!currentUser) {
    alert("Please sign in or register to proceed with your checkout.");
    window.location.href = "login.html";
    return;
  }

  // Mock checkout order saved in profile
  const orders = JSON.parse(localStorage.getItem("plant_orders")) || [];
  const orderNumber = "PM-" + Math.floor(100000 + Math.random() * 900000);
  const totalSum = cartList.reduce((sum, item) => sum + item.price * item.qty, 0);
  
  orders.push({
    orderNumber: orderNumber,
    date: new Date().toLocaleDateString(),
    itemsCount: cartList.length,
    amount: `$${totalSum.toFixed(2)}`,
    status: "Delivered Sourced Nursery"
  });
  localStorage.setItem("plant_orders", JSON.stringify(orders));

  alert(`🎉 Thank you for your purchase! Order ${orderNumber} is confirmed! We are sourcing your plants from local organic partners.`);
  cartList = [];
  saveCartToStorage();
  updateCartUI();
  
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  const cartOffcanvas = bootstrap.Offcanvas.getInstance(cartOffcanvasEl);
  if (cartOffcanvas) cartOffcanvas.hide();

  window.location.href = "profile.html";
}

function buyNow() {
  const qty = parseInt(document.getElementById("modalProductQty").value) || 1;
  const product = productsData[currentProductId];
  if (!product) return;

  // Add to cart directly
  const existingIndex = cartList.findIndex(item => item.id === currentProductId);
  if (existingIndex > -1) {
    cartList[existingIndex].qty += qty;
  } else {
    cartList.push({
      id: currentProductId,
      title: product.title,
      price: parseFloat(product.price.replace("$", "")),
      img: product.images[0],
      qty: qty
    });
  }
  saveCartToStorage();
  updateCartUI();
  
  // Close details modal
  const modalElement = document.getElementById("productDetailModal");
  const modal = bootstrap.Modal.getInstance(modalElement);
  if (modal) modal.hide();

  // Trigger checkout directly
  triggerCartCheckout();
}

// ==========================================
// 3. WISHLIST LOGIC
// ==========================================

function toggleWishlist(productId, event) {
  if (event) event.stopPropagation();
  const index = wishlistList.indexOf(productId);
  
  // Select all hearts associated with this product
  const heartIcons = document.querySelectorAll(`[onclick*="openProductDetail('${productId}')"] .product-wishlist i, [onclick*="toggleWishlist('${productId}'"] i`);
  
  if (index > -1) {
    // Remove from wishlist
    wishlistList.splice(index, 1);
    heartIcons.forEach(icon => {
      icon.classList.remove("bi-heart-fill", "text-danger");
      icon.classList.add("bi-heart");
    });
  } else {
    // Add to wishlist
    wishlistList.push(productId);
    heartIcons.forEach(icon => {
      icon.classList.remove("bi-heart");
      icon.classList.add("bi-heart-fill", "text-danger");
    });
  }
  
  saveWishlistToStorage();
  updateWishlistUI();
}

function updateWishlistUI() {
  const wishlistBadgeCount = document.getElementById("wishlistBadgeCount");
  const wishlistItemsList = document.getElementById("wishlistItemsList");
  
  if (!wishlistItemsList) return; // Not on page with wishlist modal
  
  wishlistItemsList.innerHTML = "";

  if (wishlistList.length === 0) {
    wishlistItemsList.innerHTML = `
      <div class="text-center py-4 text-muted">
        <i class="bi bi-heart-break display-4 d-block mb-2 text-secondary" style="opacity: 0.5;"></i>
        Your wishlist is empty.
      </div>
    `;
    if (wishlistBadgeCount) wishlistBadgeCount.style.display = "none";
    return;
  }

  // Populate wishlist items
  wishlistList.forEach(productId => {
    const product = productsData[productId];
    if (!product) return;

    const card = document.createElement("div");
    card.className = "wishlist-item-card d-flex align-items-center justify-content-between p-2 mb-2 bg-light rounded-3";
    card.innerHTML = `
      <div class="wishlist-item-left d-flex align-items-center gap-2">
        <img src="${product.images[0]}" alt="${product.title}" class="wishlist-item-img" style="width: 45px; height: 45px; object-fit: cover; border-radius: 8px;">
        <div class="text-start">
          <h6 class="wishlist-item-title mb-0 fw-semibold" style="font-size: 0.85rem;">${product.title}</h6>
          <span class="wishlist-item-price text-success fw-bold" style="font-size: 0.8rem;">${product.price}</span>
        </div>
      </div>
      <div class="wishlist-item-actions d-flex align-items-center gap-2">
        <button class="btn btn-sm btn-success rounded-3 py-1 px-2" style="background-color: var(--accent-emerald); border: none; font-size: 0.75rem;" onclick="addWishlistItemToCart('${productId}')">
          Add to Cart
        </button>
        <button class="wishlist-remove-btn btn btn-link text-danger p-0" onclick="toggleWishlist('${productId}')" title="Remove from wishlist">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;
    wishlistItemsList.appendChild(card);
  });

  // Update badge count
  if (wishlistBadgeCount) {
    wishlistBadgeCount.textContent = wishlistList.length;
    wishlistBadgeCount.style.display = "inline-block";
  }
}

function addWishlistItemToCart(productId) {
  const product = productsData[productId];
  if (!product) return;

  const existingIndex = cartList.findIndex(item => item.id === productId);
  if (existingIndex > -1) {
    cartList[existingIndex].qty += 1;
  } else {
    cartList.push({
      id: productId,
      title: product.title,
      price: parseFloat(product.price.replace("$", "")),
      img: product.images[0],
      qty: 1
    });
  }
  saveCartToStorage();
  updateCartUI();

  // Close Wishlist Modal
  const wishlistModalEl = document.getElementById("wishlistModal");
  const modal = bootstrap.Modal.getInstance(wishlistModalEl);
  if (modal) modal.hide();

  // Open Cart Drawer
  const cartOffcanvasEl = document.getElementById('cartOffcanvas');
  const cartOffcanvas = bootstrap.Offcanvas.getInstance(cartOffcanvasEl) || new bootstrap.Offcanvas(cartOffcanvasEl);
  cartOffcanvas.show();
}

function toggleWishlistModal() {
  const modalElement = document.getElementById("wishlistModal");
  const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
  modal.show();
}

// ==========================================
// 4. REAL-TIME SEARCH FILTERING LOGIC
// ==========================================

function filterProducts(query) {
  const lowercaseQuery = query.toLowerCase().trim();
  const productCards = document.querySelectorAll(".products-section .col-md-6, .products-section .col-lg-4, .products-section .col-md-4");
  let visibleCount = 0;
  
  productCards.forEach(card => {
    const titleEl = card.querySelector(".product-title");
    const categoryEl = card.querySelector(".product-category");
    const descEl = card.querySelector(".product-desc");
    
    if (!titleEl) return; // Skip cards that are not products
    
    const title = titleEl.textContent.toLowerCase();
    const category = categoryEl ? categoryEl.textContent.toLowerCase() : "";
    const desc = descEl ? descEl.textContent.toLowerCase() : "";
    
    if (title.includes(lowercaseQuery) || category.includes(lowercaseQuery) || desc.includes(lowercaseQuery)) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });
  
  let noResultsMsg = document.getElementById("noProductsFoundMsg");
  const container = document.querySelector(".products-section .row");
  if (visibleCount === 0 && container) {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement("div");
      noResultsMsg.id = "noProductsFoundMsg";
      noResultsMsg.className = "col-12 text-center py-5 text-muted";
      noResultsMsg.innerHTML = `
        <i class="bi bi-search-heart display-1 d-block mb-3 text-secondary" style="opacity: 0.6;"></i>
        No matching plants found. Try searching for "Snake" or "Pothos".
      `;
      container.appendChild(noResultsMsg);
    }
  } else {
    if (noResultsMsg) noResultsMsg.remove();
  }
}

function filterProductsOnKeyUp(event) {
  if (event.key === "Enter") {
    triggerSearch();
  } else {
    const isShopPage = window.location.pathname.includes("shop.html");
    if (isShopPage) {
      filterProducts(event.target.value);
    }
  }
}

function triggerSearch() {
  const query = document.getElementById("navbarSearchInput").value;
  const isShopPage = window.location.pathname.includes("shop.html");
  if (isShopPage) {
    filterProducts(query);
    const prodSection = document.querySelector(".products-section");
    if (prodSection) prodSection.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
  }
}

// ==========================================
// 5. PROFILE ACCOUNT ACTIONS
// ==========================================

function handleLogout() {
  if (confirm("Are you sure you want to sign out?")) {
    localStorage.removeItem("plant_user");
    alert("Signed out successfully.");
    window.location.href = "index.html";
  }
}

function updateProfileHeaderUI() {
  const headerInfo = document.getElementById("profileHeaderInfo");
  if (!headerInfo) return;

  if (currentUser) {
    headerInfo.innerHTML = `
      <span class="d-block fw-bold text-dark" id="userDisplayName">${currentUser.name}</span>
      <span class="d-block text-muted" id="userEmailName" style="font-size: 0.75rem;">${currentUser.email}</span>
    `;
  } else {
    headerInfo.innerHTML = `
      <span class="d-block fw-bold text-dark">Guest Account</span>
      <a class="btn btn-sm btn-success w-100 mt-2 font-weight-bold" style="background-color: var(--accent-emerald); border: none;" href="login.html">Sign In / Register</a>
    `;
  }
}

// Initialize Application State
function initAppState() {
  // 1. Highlight Navbar Active page
  const path = window.location.pathname;
  const page = path.split("/").pop();
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  // 2. Load search query if forwarded
  if (page.includes("shop.html")) {
    const params = new URLSearchParams(window.location.search);
    const searchVal = params.get("search");
    if (searchVal) {
      const searchInput = document.getElementById("navbarSearchInput");
      if (searchInput) {
        searchInput.value = searchVal;
        // Wait a tiny bit for products to render (if dynamically generated)
        setTimeout(() => filterProducts(searchVal), 100);
      }
    }
  }

  // 3. Setup drop down items
  const profileDropdownMenu = document.getElementById("profileDropdownMenu");
  if (profileDropdownMenu) {
    if (currentUser) {
      profileDropdownMenu.innerHTML = `
        <li class="px-3 py-2 border-bottom border-light" id="profileHeaderInfo">
          <span class="d-block fw-bold text-dark">${currentUser.name}</span>
          <span class="d-block text-muted" style="font-size: 0.75rem;">${currentUser.email}</span>
        </li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-dark" href="profile.html"><i class="bi bi-person me-2"></i>My Profile</a></li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-dark" href="profile.html#orders"><i class="bi bi-receipt me-2"></i>Orders History</a></li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-dark" href="profile.html#matches"><i class="bi bi-heart-half me-2"></i>My Plant Matches</a></li>
        <li><hr class="dropdown-divider my-1"></li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-danger" href="#" onclick="handleLogout()"><i class="bi bi-box-arrow-right me-2"></i>Sign Out</a></li>
      `;
    } else {
      profileDropdownMenu.innerHTML = `
        <li class="px-3 py-2 border-bottom border-light" id="profileHeaderInfo">
          <span class="d-block fw-bold text-dark">Guest Account</span>
        </li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-dark" href="login.html"><i class="bi bi-box-arrow-in-right me-2"></i>Sign In</a></li>
        <li><a class="dropdown-menu-item py-2 px-3 d-block text-decoration-none text-dark" href="register.html"><i class="bi bi-pencil-square me-2"></i>Register</a></li>
      `;
    }
  }

  // 4. Update UI counts
  updateCartUI();
  updateWishlistUI();
  updateProfileHeaderUI();
  syncHeartIcons();
}

function syncHeartIcons() {
  wishlistList.forEach(productId => {
    const heartIcons = document.querySelectorAll(`[onclick*="openProductDetail('${productId}')"] .product-wishlist i, [onclick*="toggleWishlist('${productId}'"] i`);
    heartIcons.forEach(icon => {
      icon.classList.remove("bi-heart");
      icon.classList.add("bi-heart-fill", "text-danger");
    });
  });
}

// Bind click listeners for wishlist hearts on card elements dynamically
function bindWishlistHeartEvents() {
  const cardWishlistBtns = document.querySelectorAll(".product-card .product-wishlist");
  cardWishlistBtns.forEach(btn => {
    const parentCard = btn.closest(".product-card");
    if (parentCard) {
      const clickAttr = parentCard.getAttribute("onclick");
      if (clickAttr) {
        const match = clickAttr.match(/'([^']+)'/);
        if (match && match[1]) {
          const plantId = match[1];
          btn.setAttribute("onclick", `toggleWishlist('${plantId}', event)`);
        }
      }
    }
  });
}

// Run setup
document.addEventListener("DOMContentLoaded", () => {
  initAppState();
  bindWishlistHeartEvents();
});

// Expose global methods
window.openProductDetail = openProductDetail;
window.submitComment = submitComment;
window.addToCart = addToCart;
window.removeCartItem = removeCartItem;
window.triggerCartCheckout = triggerCartCheckout;
window.buyNow = buyNow;
window.toggleWishlist = toggleWishlist;
window.toggleWishlistModal = toggleWishlistModal;
window.addWishlistItemToCart = addWishlistItemToCart;
window.filterProductsOnKeyUp = filterProductsOnKeyUp;
window.triggerSearch = triggerSearch;
window.handleLogout = handleLogout;
window.initAppState = initAppState;
window.productsData = productsData;