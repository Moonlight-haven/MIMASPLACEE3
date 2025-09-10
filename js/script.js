// Get products from localStorage or use default ones
const products = JSON.parse(localStorage.getItem('storeProducts')) || [
    {
        id: 1,
        name: "High Quality Hand Bag",
        originalPrice: "₦18,000",
        price: "₦15,000",
        description: "Light and comfortable hand bag for summer days",
        image: "https://files.catbox.moe/da5lzg.png",
        category: "bags",
        mainCategory: "bags",
        discount: "17% off",
        rating: 4.7,
        ratingCount: "1.7K",
        purchases: "3K+ bought in past month",
        delivery: "FREE delivery Sep 12 - 16",
        soldOut: false
    },
    {
        id: 2,
        name: "Portable Hand Bag",
        originalPrice: "₦17,000",
        price: "₦12,000",
        description: "Compact and stylish portable hand bag",
        image: "https://files.catbox.moe/da5lzg.png",
        category: "bags",
        mainCategory: "bags",
        discount: "29% off",
        rating: 4.5,
        ratingCount: "892",
        purchases: "1.2K+ bought in past month",
        delivery: "FREE delivery Sep 13 - 17",
        soldOut: false
    }
];

// Load featured products on homepage
document.addEventListener('DOMContentLoaded', function() {
    const featuredContainer = document.getElementById('featured-products');
    
    if (featuredContainer) {
        // Display first 4 products as featured
        const featuredProducts = products.slice(0, 4);
        
        featuredProducts.forEach(product => {
            const productCard = createProductCard(product);
            featuredContainer.appendChild(productCard);
        });
    }
    
    // Load all products on products page
    const allProductsContainer = document.getElementById('all-products');
    if (allProductsContainer) {
        loadProducts(products);
        
        // Filter products by category
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.getAttribute('data-filter');
                
                if (category === 'all') {
                    loadProducts(products);
                } else {
                    // Filter by main category
                    const filteredProducts = products.filter(product => product.mainCategory === category);
                    loadProducts(filteredProducts);
                }
            });
        });
    }
});

function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    // Generate star rating HTML
    const fullStars = Math.floor(product.rating);
    const halfStar = product.rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let starsHTML = '';
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    // Add discount badge if product has a discount
    const discountBadge = product.discount ? 
        `<span class="discount-badge">${product.discount}</span>` : '';
    
    // Add sold out badge if product is sold out
    const soldOutBadge = product.soldOut ? 
        `<span class="sold-out-badge">SOLD OUT</span>` : '';
        
    // Create pricing HTML
    const priceHTML = product.originalPrice ? 
        `<div class="price-container">
            <span class="original-price">${product.originalPrice}</span>
            <span class="current-price">${product.price}</span>
            <span class="savings-badge">Save ${product.discount}</span>
        </div>` : 
        `<div class="price-container">
            <span class="current-price">${product.price}</span>
        </div>`;
    
    productCard.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://files.catbox.moe/da5lzg.png'">
            ${discountBadge}
            ${soldOutBadge}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="rating">
                <div class="stars">${starsHTML}</div>
                <span class="rating-count">${product.ratingCount}</span>
            </div>
            ${priceHTML}
            <div class="purchase-info">${product.purchases}</div>
            <p class="product-description">${product.description}</p>
            <div class="delivery-info">${product.delivery}</div>
            <a href="https://Wa.me/2348063881526?text=I'M FROM YOUR WEBSITE. I want to order: ${product.name} (Product ID: ${product.id})" class="btn order-btn" target="_blank">Order Now</a>
        </div>
    `;
    
    return productCard;
}

function loadProducts(productsArray) {
    const container = document.getElementById('all-products');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Check if there are products to show
    if (productsArray.length === 0) {
        container.innerHTML = '<p class="no-products">No products found in this category.</p>';
        return;
    }
    
    // Add products to container
    productsArray.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Make sure to update localStorage when products change
function updateProductsStorage() {
    localStorage.setItem('storeProducts', JSON.stringify(products));
}