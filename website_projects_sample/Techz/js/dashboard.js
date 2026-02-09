document.addEventListener('DOMContentLoaded', function() {
  // Initialize Charts
  initSalesChart();
  initTrafficChart();
  initRevenueChart();
  
  // Sidebar Navigation
  const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
  
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all links
      sidebarLinks.forEach(l => l.classList.remove('active'));
      
      // Add active class to clicked link
      this.classList.add('active');
      
      // Here you would typically load different content based on the clicked link
      // For this demo, we'll just show a message
      const section = this.getAttribute('data-section');
      showSection(section);
    });
  });
  
  // Initialize with dashboard section
  showSection('dashboard');
});

function showSection(section) {
  const dashboardContent = document.querySelector('.dashboard-content');
  
  // Clear current content
  dashboardContent.innerHTML = '';
  
  // Add header
  const header = document.createElement('div');
  header.className = 'dashboard-header';
  header.innerHTML = `
    <h1>${section.charAt(0).toUpperCase() + section.slice(1)}</h1>
    <div class="user-info">
      <div class="user-avatar">
        <img src="assets/founder.jpg" alt="User">
      </div>
      <div>
        <div class="user-name">Admin User</div>
        <div class="user-role">Administrator</div>
      </div>
    </div>
  `;
  dashboardContent.appendChild(header);
  
  // Add section-specific content
  switch(section) {
    case 'dashboard':
      showDashboardSection();
      break;
    case 'stats':
      showStatsSection();
      break;
    case 'products':
      showProductsSection();
      break;
    case 'settings':
      showSettingsSection();
      break;
    default:
      showDashboardSection();
  }
}

function showDashboardSection() {
  const dashboardContent = document.querySelector('.dashboard-content');
  
  // Stats Grid
  const statsGrid = document.createElement('div');
  statsGrid.className = 'stats-grid';
  statsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-title">Total Sales</div>
        <div class="stat-icon"><i class="fas fa-shopping-cart"></i></div>
      </div>
      <div class="stat-value">$12,345</div>
      <div class="stat-change">+12% from last month</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-title">New Customers</div>
        <div class="stat-icon"><i class="fas fa-users"></i></div>
      </div>
      <div class="stat-value">1,234</div>
      <div class="stat-change">+8% from last month</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-title">Total Orders</div>
        <div class="stat-icon"><i class="fas fa-box"></i></div>
      </div>
      <div class="stat-value">456</div>
      <div class="stat-change">+15% from last month</div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div class="stat-title">Conversion Rate</div>
        <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
      </div>
      <div class="stat-value">3.45%</div>
      <div class="stat-change">+2% from last month</div>
    </div>
  `;
  dashboardContent.appendChild(statsGrid);
  
  // Charts Container
  const chartsContainer = document.createElement('div');
  chartsContainer.className = 'charts-container';
  chartsContainer.style.display = 'grid';
  chartsContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(500px, 1fr))';
  chartsContainer.style.gap = '20px';
  
  // Sales Chart
  const salesChartContainer = document.createElement('div');
  salesChartContainer.className = 'chart-container';
  salesChartContainer.innerHTML = `
    <h3>Sales Overview</h3>
    <canvas id="sales-chart"></canvas>
  `;
  chartsContainer.appendChild(salesChartContainer);
  
  // Traffic Chart
  const trafficChartContainer = document.createElement('div');
  trafficChartContainer.className = 'chart-container';
  trafficChartContainer.innerHTML = `
    <h3>Traffic Sources</h3>
    <canvas id="traffic-chart"></canvas>
  `;
  chartsContainer.appendChild(trafficChartContainer);
  
  dashboardContent.appendChild(chartsContainer);
  
  // Revenue Chart
  const revenueChartContainer = document.createElement('div');
  revenueChartContainer.className = 'chart-container';
  revenueChartContainer.style.marginTop = '20px';
  revenueChartContainer.innerHTML = `
    <h3>Revenue Trend</h3>
    <canvas id="revenue-chart"></canvas>
  `;
  dashboardContent.appendChild(revenueChartContainer);
  
  // Initialize Charts
  initSalesChart();
  initTrafficChart();
  initRevenueChart();
}

function showStatsSection() {
  const dashboardContent = document.querySelector('.dashboard-content');
  
  // Stats Table
  const statsTable = document.createElement('div');
  statsTable.className = 'stats-table-container';
  statsTable.style.background = 'var(--card-bg)';
  statsTable.style.border = '1px solid var(--card-border)';
  statsTable.style.borderRadius = '15px';
  statsTable.style.padding = '20px';
  statsTable.style.overflow = 'auto';
  
  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  
  // Table Header
  const thead = document.createElement('thead');
  thead.innerHTML = `
    <tr>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Product</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Price</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Sold</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Revenue</th>
    </tr>
  `;
  table.appendChild(thead);
  
  // Table Body
  const tbody = document.createElement('tbody');
  
  const products = [
    { name: 'TechZ Pro Laptop', price: 1299.99, sold: 45, revenue: 58499.55 },
    { name: 'TechZ Wireless Earbuds', price: 199.99, sold: 120, revenue: 23998.80 },
    { name: 'TechZ Smartwatch', price: 349.99, sold: 78, revenue: 27299.22 },
    { name: 'TechZ 4K Webcam', price: 149.99, sold: 95, revenue: 14249.05 },
    { name: 'TechZ Mechanical Keyboard', price: 179.99, sold: 62, revenue: 11159.38 },
    { name: 'TechZ Portable SSD', price: 249.99, sold: 38, revenue: 9499.62 },
    { name: 'TechZ Wireless Mouse', price: 79.99, sold: 156, revenue: 12478.44 },
    { name: 'TechZ USB-C Hub', price: 89.99, sold: 87, revenue: 7829.13 }
  ];
  
  products.forEach(product => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">${product.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">$${product.price.toFixed(2)}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">${product.sold}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">$${product.revenue.toFixed(2)}</td>
    `;
    tbody.appendChild(row);
  });
  
  table.appendChild(tbody);
  statsTable.appendChild(table);
  dashboardContent.appendChild(statsTable);
}

function showProductsSection() {
  const dashboardContent = document.querySelector('.dashboard-content');
  
  // Products Table
  const productsTable = document.createElement('div');
  productsTable.className = 'products-table-container';
  productsTable.style.background = 'var(--card-bg)';
  productsTable.style.border = '1px solid var(--card-border)';
  productsTable.style.borderRadius = '15px';
  productsTable.style.padding = '20px';
  productsTable.style.overflow = 'auto';
  
  const tableHeader = document.createElement('div');
  tableHeader.style.display = 'flex';
  tableHeader.style.justifyContent = 'space-between';
  tableHeader.style.alignItems = 'center';
  tableHeader.style.marginBottom = '20px';
  tableHeader.innerHTML = `
    <h3>Product Management</h3>
    <button class="btn">Add New Product</button>
  `;
  productsTable.appendChild(tableHeader);
  
  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  
  // Table Header
  const thead = document.createElement('thead');
  thead.innerHTML = `
    <tr>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Image</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Name</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Price</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Stock</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Status</th>
      <th style="text-align: left; padding: 10px; border-bottom: 1px solid var(--card-border);">Actions</th>
    </tr>
  `;
  table.appendChild(thead);
  
  // Table Body
  const tbody = document.createElement('tbody');
  
  const products = [
    { name: 'TechZ Pro Laptop', price: 1299.99, stock: 25, status: 'In Stock', image: 'assets/product1.jpg' },
    { name: 'TechZ Wireless Earbuds', price: 199.99, stock: 50, status: 'In Stock', image: 'assets/product2.jpg' },
    { name: 'TechZ Smartwatch', price: 349.99, stock: 0, status: 'Out of Stock', image: 'assets/product3.jpg' },
    { name: 'TechZ 4K Webcam', price: 149.99, stock: 15, status: 'In Stock', image: 'assets/product4.jpg' },
    { name: 'TechZ Mechanical Keyboard', price: 179.99, stock: 30, status: 'In Stock', image: 'assets/product5.jpg' },
    { name: 'TechZ Portable SSD', price: 249.99, stock: 10, status: 'Low Stock', image: 'assets/product6.jpg' },
    { name: 'TechZ Wireless Mouse', price: 79.99, stock: 40, status: 'In Stock', image: 'assets/product7.jpg' },
    { name: 'TechZ USB-C Hub', price: 89.99, stock: 5, status: 'Low Stock', image: 'assets/product8.jpg' }
  ];
  
  products.forEach(product => {
    const row = document.createElement('tr');
    
    let statusColor = 'var(--accent-color)';
    if (product.status === 'Out of Stock') statusColor = '#ff4757';
    if (product.status === 'Low Stock') statusColor = '#ffa502';
    
    row.innerHTML = `
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">
        <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
      </td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">${product.name}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">$${product.price.toFixed(2)}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">${product.stock}</td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">
        <span style="background-color: ${statusColor}; color: white; padding: 3px 8px; border-radius: 12px; font-size: 0.8rem;">${product.status}</span>
      </td>
      <td style="padding: 10px; border-bottom: 1px solid var(--card-border);">
        <button class="btn btn-small" style="margin-right: 5px;">Edit</button>
        <button class="btn btn-small" style="background-color: #ff4757;">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
  
  table.appendChild(tbody);
  productsTable.appendChild(table);
  dashboardContent.appendChild(productsTable);
}

function showSettingsSection() {
  const dashboardContent = document.querySelector('.dashboard-content');
  
  // Settings Form
  const settingsForm = document.createElement('div');
  settingsForm.className = 'settings-form';
  settingsForm.style.background = 'var(--card-bg)';
  settingsForm.style.border = '1px solid var(--card-border)';
  settingsForm.style.borderRadius = '15px';
  settingsForm.style.padding = '20px';
  
  const formTitle = document.createElement('h3');
  formTitle.textContent = 'Settings';
  settingsForm.appendChild(formTitle);
  
  // Account Settings
  const accountSettings = document.createElement('div');
  accountSettings.className = 'settings-section';
  accountSettings.style.marginBottom = '30px';
  
  const accountTitle = document.createElement('h4');
  accountTitle.textContent = 'Account Settings';
  accountTitle.style.marginBottom = '15px';
  accountSettings.appendChild(accountTitle);
  
  const formGroup1 = document.createElement('div');
  formGroup1.className = 'form-group';
  formGroup1.innerHTML = `
    <label for="username">Username</label>
    <input type="text" id="username" value="admin" style="width: 100%; padding: 10px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--card-border); border-radius: 5px; color: var(--text-color);">
  `;
  accountSettings.appendChild(formGroup1);
  
  const formGroup2 = document.createElement('div');
  formGroup2.className = 'form-group';
  formGroup2.innerHTML = `
    <label for="email">Email</label>
    <input type="email" id="email" value="admin@techz.com" style="width: 100%; padding: 10px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--card-border); border-radius: 5px; color: var(--text-color);">
  `;
  accountSettings.appendChild(formGroup2);
  
  settingsForm.appendChild(accountSettings);
  
  // Notification Settings
  const notificationSettings = document.createElement('div');
  notificationSettings.className = 'settings-section';
  notificationSettings.style.marginBottom = '30px';
  
  const notificationTitle = document.createElement('h4');
  notificationTitle.textContent = 'Notification Settings';
  notificationTitle.style.marginBottom = '15px';
  notificationSettings.appendChild(notificationTitle);
  
  const checkboxGroup1 = document.createElement('div');
  checkboxGroup1.className = 'checkbox-group';
  checkboxGroup1.style.marginBottom = '10px';
  checkboxGroup1.innerHTML = `
    <label style="display: flex; align-items: center;">
      <input type="checkbox" checked style="margin-right: 10px;">
      <span>Email notifications</span>
    </label>
  `;
  notificationSettings.appendChild(checkboxGroup1);
  
  const checkboxGroup2 = document.createElement('div');
  checkboxGroup2.className = 'checkbox-group';
  checkboxGroup2.style.marginBottom = '10px';
  checkboxGroup2.innerHTML = `
    <label style="display: flex; align-items: center;">
      <input type="checkbox" checked style="margin-right: 10px;">
      <span>Push notifications</span>
    </label>
  `;
  notificationSettings.appendChild(checkboxGroup2);
  
  settingsForm.appendChild(notificationSettings);
  
  // Appearance Settings
  const appearanceSettings = document.createElement('div');
  appearanceSettings.className = 'settings-section';
  appearanceSettings.style.marginBottom = '30px';
  
  const appearanceTitle = document.createElement('h4');
  appearanceTitle.textContent = 'Appearance';
  appearanceTitle.style.marginBottom = '15px';
  appearanceSettings.appendChild(appearanceTitle);
  
  const radioGroup1 = document.createElement('div');
  radioGroup1.className = 'radio-group';
  radioGroup1.style.marginBottom = '10px';
  radioGroup1.innerHTML = `
    <label style="display: flex; align-items: center;">
      <input type="radio" name="theme" value="dark" checked style="margin-right: 10px;">
      <span>Dark Mode</span>
    </label>
  `;
  appearanceSettings.appendChild(radioGroup1);
  
  const radioGroup2 = document.createElement('div');
  radioGroup2.className = 'radio-group';
  radioGroup2.style.marginBottom = '10px';
  radioGroup2.innerHTML = `
    <label style="display: flex; align-items: center;">
      <input type="radio" name="theme" value="light" style="margin-right: 10px;">
      <span>Light Mode</span>
    </label>
  `;
  appearanceSettings.appendChild(radioGroup2);
  
  settingsForm.appendChild(appearanceSettings);
  
  // Save Button
  const saveButton = document.createElement('button');
  saveButton.className = 'btn';
  saveButton.textContent = 'Save Changes';
  saveButton.style.marginTop = '20px';
  settingsForm.appendChild(saveButton);
  
  dashboardContent.appendChild(settingsForm);
}

function initSalesChart() {
  const salesChart = document.getElementById('sales-chart');
  
  if (!salesChart) return;
  
  const ctx = salesChart.getContext('2d');
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Sales',
        data: [3000, 4500, 4000, 5000, 5500, 6000],
        backgroundColor: 'rgba(0, 170, 255, 0.2)',
        borderColor: 'rgba(0, 170, 255, 1)',
        borderWidth: 2,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      }
    }
  });
}

function initTrafficChart() {
  const trafficChart = document.getElementById('traffic-chart');
  
  if (!trafficChart) return;
  
  const ctx = trafficChart.getContext('2d');
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Direct', 'Social', 'Referral', 'Organic'],
      datasets: [{
        data: [30, 25, 20, 25],
        backgroundColor: [
          'rgba(0, 170, 255, 0.7)',
          'rgba(122, 95, 255, 0.7)',
          'rgba(255, 107, 107, 0.7)',
          'rgba(46, 213, 115, 0.7)'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      }
    }
  });
}

function initRevenueChart() {
  const revenueChart = document.getElementById('revenue-chart');
  
  if (!revenueChart) return;
  
  const ctx = revenueChart.getContext('2d');
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Revenue',
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        backgroundColor: 'rgba(122, 95, 255, 0.7)',
        borderColor: 'rgba(122, 95, 255, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        },
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.7)'
          }
        }
      }
    }
  });
}