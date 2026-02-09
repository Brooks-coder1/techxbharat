document.addEventListener('DOMContentLoaded', function() {
  // Search functionality
  const searchInput = document.getElementById('search-input');
  const productCards = document.querySelectorAll('.product-card');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      
      productCards.forEach(card => {
        const productName = card.querySelector('.product-info h3').textContent.toLowerCase();
        
        if (productName.includes(searchTerm)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
  
  // Filter functionality
  const filterDropdown = document.getElementById('filter-dropdown');
  
  if (filterDropdown) {
    filterDropdown.addEventListener('change', function() {
      const filterValue = this.value;
      
      productCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'block';
        } else {
          const productCategory = card.getAttribute('data-category');
          
          if (productCategory === filterValue) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  }
  
  // Product detail modal
  const productDetailModal = document.getElementById('product-detail-modal');
  const closeDetailModal = document.getElementById('close-detail-modal');
  const viewButtons = document.querySelectorAll('.view-btn');
  
  viewButtons.forEach(button => {
    button.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      showProductDetail(productId);
    });
  });
  
  if (closeDetailModal) {
    closeDetailModal.addEventListener('click', function() {
      productDetailModal.classList.remove('active');
    });
  }
  
  window.addEventListener('click', function(e) {
    if (e.target === productDetailModal) {
      productDetailModal.classList.remove('active');
    }
  });
});

function showProductDetail(productId) {
  // This would normally fetch product data from a server
  // For this demo, we'll use hardcoded data
  
  const products = {
    'product1': {
      id: 'product1',
      name: 'TechZ Pro Laptop',
      price: 1299.99,
      image: 'assets/product1.jpg',
      description: 'The TechZ Pro Laptop is designed for professionals who demand power and performance. With its cutting-edge processor and stunning display, it\'s the perfect tool for creative work, gaming, and everything in between.',
      specs: [
        'Intel Core i9 12th Gen Processor',
        '32GB DDR5 RAM',
        '1TB NVMe SSD',
        '16" 4K OLED Display',
        'NVIDIA RTX 3080 Ti GPU',
        'All-day battery life'
      ]
    },
    'product2': {
      id: 'product2',
      name: 'TechZ Wireless Earbuds',
      price: 199.99,
      image: 'assets/product2.jpg',
      description: 'Experience premium sound quality with TechZ Wireless Earbuds. Featuring active noise cancellation and exceptional comfort, these earbuds are perfect for music lovers and professionals alike.',
      specs: [
        'Active Noise Cancellation',
        '30-hour battery life with charging case',
        'IPX5 water resistance',
        'Bluetooth 5.2 connectivity',
        'Touch controls',
        'Premium sound quality'
      ]
    },
    'product3': {
      id: 'product3',
      name: 'TechZ Smartwatch',
      price: 349.99,
      image: 'assets/product3.jpg',
      description: 'Stay connected and track your fitness with the TechZ Smartwatch. With its vibrant display and comprehensive health features, it\'s the perfect companion for your active lifestyle.',
      specs: [
        '1.4" AMOLED display',
        'Heart rate and SpO2 monitoring',
        'GPS tracking',
        '7-day battery life',
        'Water resistant to 50m',
        'Compatible with iOS and Android'
      ]
    },
    'product4': {
      id: 'product4',
      name: 'TechZ 4K Webcam',
      price: 149.99,
      image: 'assets/product4.jpg',
      description: 'Elevate your video calls with the TechZ 4K Webcam. Crystal clear video, automatic low-light correction, and a wide-angle lens make this the perfect webcam for remote work and content creation.',
      specs: [
        '4K resolution at 30fps',
        'Auto-focus and low-light correction',
        '90° field of view',
        'Built-in dual microphones',
        'Universal clip mount',
        'Compatible with all major video conferencing apps'
      ]
    },
    'product5': {
      id: 'product5',
      name: 'TechZ Mechanical Keyboard',
      price: 179.99,
      image: 'assets/product5.jpg',
      description: 'Type in style with the TechZ Mechanical Keyboard. Featuring customizable RGB backlighting and premium mechanical switches, this keyboard offers the perfect blend of aesthetics and performance.',
      specs: [
        'Mechanical switches with customizable actuation',
        'Per-key RGB backlighting',
        'Aluminum frame',
        'Programmable keys',
        'USB-C connectivity',
        'Detachable cable'
      ]
    },
    'product6': {
      id: 'product6',
      name: 'TechZ Portable SSD',
      price: 249.99,
      image: 'assets/product6.jpg',
      description: 'Take your data anywhere with the TechZ Portable SSD. Lightning-fast transfer speeds and rugged durability make this the perfect storage solution for professionals on the go.',
      specs: [
        '2TB capacity',
        'Up to 1050MB/s transfer speed',
        'Shock and water resistant',
        'USB-C and USB-A compatibility',
        'Hardware encryption',
        'Compact and durable design'
      ]
    },
    'product7': {
      id: 'product7',
      name: 'TechZ Wireless Mouse',
      price: 79.99,
      image: 'assets/product7.jpg',
      description: 'Precision meets comfort with the TechZ Wireless Mouse. Ergonomic design, customizable buttons, and smooth tracking make this the perfect mouse for work and play.',
      specs: [
        'Ergonomic design',
        '16000 DPI sensor',
        '6 programmable buttons',
        '70-hour battery life',
        'Bluetooth and 2.4GHz connectivity',
        'Compatible with Windows, Mac, and Linux'
      ]
    },
    'product8': {
      id: 'product8',
      name: 'TechZ USB-C Hub',
      price: 89.99,
      image: 'assets/product8.jpg',
      description: 'Expand your connectivity with the TechZ USB-C Hub. With multiple ports and 4K HDMI output, this hub turns a single USB-C port into a powerful workstation.',
      specs: [
        '7-in-1 design',
        '4K HDMI output',
        'USB 3.0 ports (x3)',
        'SD and microSD card readers',
        '100W Power Delivery',
        'Aluminum construction'
      ]
    }
  };
  
  const product = products[productId];
  
  if (!product) return;
  
  const productDetailModal = document.getElementById('product-detail-modal');
  const productDetailContent = document.getElementById('product-detail-content');
  
  if (!productDetailModal || !productDetailContent) return;
  
  let specsHTML = '';
  product.specs.forEach(spec => {
    specsHTML += `<li>${spec}</li>`;
  });
  
  productDetailContent.innerHTML = `
    <div class="product-detail-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-detail-info">
      <h2>${product.name}</h2>
      <div class="product-detail-price">$${product.price.toFixed(2)}</div>
      <p>${product.description}</p>
      <h3>Specifications:</h3>
      <ul>
        ${specsHTML}
      </ul>
      <div class="product-detail-actions">
        <button class="btn" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}')">Add to Cart</button>
        <button class="btn btn-secondary" onclick="productDetailModal.classList.remove('active')">Close</button>
      </div>
    </div>
  `;
  
  productDetailModal.classList.add('active');
}