// Admin functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is on login page
    if (window.location.pathname.endsWith('admin.html')) {
        const loginForm = document.getElementById('admin-login-form');
        
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                
                if (email === 'Miracleise001@gmail.com' && password === 'MIMASPLACE0001') {
                    localStorage.setItem('adminLoggedIn', 'true');
                    window.location.href = 'admin-panel.html';
                } else {
                    alert('Invalid login credentials. Please try again.');
                }
            });
        }
    }
    
    // Check if user is on admin panel
    if (window.location.pathname.endsWith('admin-panel.html')) {
        // Check if admin is logged in
        if (localStorage.getItem('adminLoggedIn') !== 'true') {
            window.location.href = 'admin.html';
            return;
        }
        
        // Load products immediately
        loadAdminProducts();
        updateProductCount();
        
        // Refresh products button
        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', function() {
                loadAdminProducts();
                updateProductCount();
                showNotification('Products refreshed successfully!', 'success');
            });
        }
        
        // Handle product form submission
        const productForm = document.getElementById('product-form');
        if (productForm) {
            productForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('product-name').value;
                const price = document.getElementById('product-price').value;
                const originalPrice = document.getElementById('original-price').value;
                const discount = document.getElementById('product-discount').value;
                const description = document.getElementById('product-description').value;
                const category = document.getElementById('product-category').value;
                const image = document.getElementById('product-image').value;
                const soldOut = document.getElementById('product-soldout').checked;
                
                // Validate required fields
                if (!name || !price || !description || !category || !image) {
                    showNotification('Please fill in all required fields.', 'error');
                    return;
                }
                
                // Create new product
                const newProduct = {
                    id: generateProductId(),
                    name: name,
                    price: `₦${Number(price).toLocaleString()}`,
                    originalPrice: originalPrice ? `₦${Number(originalPrice).toLocaleString()}` : null,
                    discount: discount || null,
                    description: description,
                    category: category,
                    mainCategory: category,
                    image: image,
                    rating: 4.5,
                    ratingCount: "1K",
                    purchases: "New product",
                    delivery: "FREE delivery within 3-5 days",
                    soldOut: soldOut
                };
                
                // Add to products array
                products.push(newProduct);
                
                // Save to localStorage
                localStorage.setItem('storeProducts', JSON.stringify(products));
                
                // Reload and update
                loadAdminProducts();
                updateProductCount();
                
                // Reset form but keep image URL
                document.getElementById('product-name').value = '';
                document.getElementById('product-price').value = '';
                document.getElementById('original-price').value = '';
                document.getElementById('product-discount').value = '';
                document.getElementById('product-description').value = '';
                document.getElementById('product-category').value = '';
                document.getElementById('product-soldout').checked = false;
                
                showNotification('Product added successfully! It will appear in both "All Products" and "' + category.charAt(0).toUpperCase() + category.slice(1) + '" category.', 'success');
            });
        }
        
        // Logout functionality
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                localStorage.removeItem('adminLoggedIn');
                window.location.href = 'index.html';
            });
        }
    }
});

// Generate unique product ID
function generateProductId() {
    return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
}

// Load products into admin panel
function loadAdminProducts() {
    const productsContainer = document.getElementById('admin-products');
    if (!productsContainer) return;
    
    // Clear container
    productsContainer.innerHTML = '';
    
    // Check if we have products
    if (!products || products.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-box-open"></i>
                <h3>No Products Yet</h3>
                <p>Add your first product using the form above</p>
            </div>
        `;
        return;
    }
    
    // Add products to container (newest first)
    const sortedProducts = [...products].reverse();
    
    sortedProducts.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.setAttribute('data-id', product.id);
        productItem.innerHTML = `
            ${product.soldOut ? '<div class="sold-out-badge">SOLD OUT</div>' : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://files.catbox.moe/da5lzg.png'">
                <div class="product-category-badge">${product.category.toUpperCase()}</div>
            </div>
            <div class="product-details">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price} ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}</p>
                <p class="product-desc">${product.description}</p>
                <p class="product-status"><strong>Status:</strong> ${product.soldOut ? 'Sold Out' : 'Available'} | <strong>Category:</strong> ${product.category}</p>
            </div>
            <div class="product-actions">
                <button class="edit-btn" data-id="${product.id}"><i class="fas fa-edit"></i> Edit</button>
                <button class="soldout-btn" data-id="${product.id}">${product.soldOut ? '<i class="fas fa-undo"></i> Restock' : '<i class="fas fa-times"></i> Mark Sold Out'}</button>
                <button class="delete-btn" data-id="${product.id}"><i class="fas fa-trash"></i> Delete</button>
            </div>
        `;
        productsContainer.appendChild(productItem);
    });
    
    // Add event listeners
    attachProductEventListeners();
}

// Attach event listeners to product buttons
function attachProductEventListeners() {
    // Edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            editProduct(productId);
        });
    });
    
    // Delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            deleteProduct(productId);
        });
    });
    
    // Sold out buttons
    document.querySelectorAll('.soldout-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            toggleSoldOut(productId);
        });
    });
}

// Edit product function
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Populate form with product data
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price.replace('₦', '').replace(/,/g, '');
    document.getElementById('original-price').value = product.originalPrice ? product.originalPrice.replace('₦', '').replace(/,/g, '') : '';
    document.getElementById('product-discount').value = product.discount || '';
    document.getElementById('product-description').value = product.description;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-soldout').checked = product.soldOut;
    
    // Scroll to form
    document.querySelector('.product-form').scrollIntoView({ behavior: 'smooth' });
    
    showNotification(`Editing: ${product.name}. Update the values and click "Add Product" to save changes.`, 'info');
}

// Delete product function
function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
        const productIndex = products.findIndex(p => p.id === productId);
        if (productIndex !== -1) {
            const productName = products[productIndex].name;
            products.splice(productIndex, 1);
            localStorage.setItem('storeProducts', JSON.stringify(products));
            loadAdminProducts();
            updateProductCount();
            showNotification(`"${productName}" has been deleted successfully.`, 'success');
        }
    }
}

// Toggle sold out status
function toggleSoldOut(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        product.soldOut = !product.soldOut;
        localStorage.setItem('storeProducts', JSON.stringify(products));
        loadAdminProducts();
        showNotification(`Product ${product.soldOut ? 'marked as sold out' : 'restocked'}!`, 'success');
    }
}

// Update product count
function updateProductCount() {
    const countElement = document.getElementById('total-products');
    if (countElement) {
        countElement.textContent = products.length;
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Make function available globally
window.showNotification = showNotification;