document.addEventListener('DOMContentLoaded', function() {
  // Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
  
  themeToggle.addEventListener('click', function() {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
  
  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');
  
  mobileMenuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });
  
  // Header Scroll Effect
  const header = document.getElementById('header');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Active Navigation Link
  const navLinksItems = document.querySelectorAll('.nav-links a');
  
  navLinksItems.forEach(link => {
    if (link.getAttribute('href') === window.location.pathname) {
      link.classList.add('active');
    }
  });
  
  // Scroll Reveal Animation
  const revealElements = document.querySelectorAll('.reveal');
  
  function reveal() {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight - 100) {
        element.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', reveal);
  reveal(); // Initial check
  
  // Cart Counter
  updateCartCounter();
  
  // Cart Modal
  const cartModal = document.getElementById('cart-modal');
  const cartIcon = document.getElementById('cart-icon');
  const closeModal = document.getElementById('close-modal');
  
  if (cartIcon) {
    cartIcon.addEventListener('click', function() {
      cartModal.classList.add('active');
      renderCartItems();
    });
  }
  
  if (closeModal) {
    closeModal.addEventListener('click', function() {
      cartModal.classList.remove('active');
    });
  }
  
  window.addEventListener('click', function(e) {
    if (e.target === cartModal) {
      cartModal.classList.remove('active');
    }
  });
  
  // Form Validation
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (validateForm()) {
        showSuccessAnimation();
        contactForm.reset();
      }
    });
  }
});

// Cart Functions
function updateCartCounter() {
  const cart = JSON.parse(localStorage.getItem('techz-cart')) || [];
  const cartCount = document.getElementById('cart-count');
  
  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
      cartCount.style.display = 'flex';
    } else {
      cartCount.style.display = 'none';
    }
  }
}

function addToCart(productId, name, price, image) {
  const cart = JSON.parse(localStorage.getItem('techz-cart')) || [];
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: productId,
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }
  
  localStorage.setItem('techz-cart', JSON.stringify(cart));
  updateCartCounter();
  showToast(`${name} added to cart!`);
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem('techz-cart')) || [];
  
  cart = cart.filter(item => item.id !== productId);
  
  localStorage.setItem('techz-cart', JSON.stringify(cart));
  updateCartCounter();
  renderCartItems();
}

function updateQuantity(productId, change) {
  let cart = JSON.parse(localStorage.getItem('techz-cart')) || [];
  
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    item.quantity += change;
    
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      localStorage.setItem('techz-cart', JSON.stringify(cart));
      updateCartCounter();
      renderCartItems();
    }
  }
}

function renderCartItems() {
  const cart = JSON.parse(localStorage.getItem('techz-cart')) || [];
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalElement = document.getElementById('cart-total');
  
  if (!cartItemsContainer) return;
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalElement.textContent = '$0';
    return;
  }
  
  let cartHTML = '';
  let total = 0;
  
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    
    cartHTML += `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-quantity">
            <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
            <span class="quantity-value">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
          </div>
        </div>
        <button class="quantity-btn" onclick="removeFromCart('${item.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
  });
  
  cartItemsContainer.innerHTML = cartHTML;
  cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="fas fa-check-circle"></i>
    </div>
    <div class="toast-message">${message}</div>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 3000);
}

function validateForm() {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  let isValid = true;
  
  // Reset error states
  document.querySelectorAll('.form-group').forEach(group => {
    group.classList.remove('error');
  });
  
  // Validate name
  if (!name.value.trim()) {
    name.parentElement.classList.add('error');
    isValid = false;
  }
  
  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRegex.test(email.value)) {
    email.parentElement.classList.add('error');
    isValid = false;
  }
  
  // Validate message
  if (!message.value.trim()) {
    message.parentElement.classList.add('error');
    isValid = false;
  }
  
  return isValid;
}

function showSuccessAnimation() {
  const contactForm = document.getElementById('contact-form');
  const successAnimation = document.getElementById('success-animation');
  
  contactForm.style.display = 'none';
  successAnimation.classList.add('show');
  
  setTimeout(() => {
    contactForm.style.display = 'block';
    successAnimation.classList.remove('show');
  }, 3000);
}