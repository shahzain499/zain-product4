// COMPLETE PRODUCT CATALOG - REAL MOBILES + LAPTOPS
const products = [
    // MOBILES
    { id: 1, name: 'iPhone 15 Pro Max 256GB', price: 145000, category: 'mobile', images: ['https://images.unsplash.com/photo-1692111875257-374b1f94de50?w=400', 'https://images.unsplash.com/photo-1692111875257-374b1f94de50?w=300&crop=entropy', 'https://images.unsplash.com/photo-1692111875257-374b1f94de50?w=300&fit=crop'] },
    { id: 2, name: 'Samsung Galaxy S25 Ultra', price: 165000, category: 'mobile', images: ['https://images.unsplash.com/photo-1701554284570-350237b96164?w=400', 'https://images.unsplash.com/photo-1701554284570-350237b96164?w=300&crop=entropy', 'https://images.unsplash.com/photo-1701554284570-350237b96164?w=300&fit=crop'] },
    { id: 3, name: 'Google Pixel 9 Pro', price: 125000, category: 'mobile', images: ['https://images.unsplash.com/photo-1726867678346-028 role=img', 'https://images.unsplash.com/photo-1726867678346-028?w=300&crop=entropy'] },
    
    // LAPTOPS
    { id: 4, name: 'MacBook Pro M3 16"', price: 285000, category: 'laptop', images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&crop=entropy', 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&fit=crop'] },
    { id: 5, name: 'Dell XPS 13', price: 195000, category: 'laptop', images: ['https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400', 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=300&crop=entropy'] },
    { id: 6, name: 'ASUS ROG Strix G16', price: 235000, category: 'laptop', images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&crop=entropy', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&fit=crop'] },
    
    // MORE PRODUCTS
    { id: 7, name: 'iPhone 15 Pro 128GB', price: 125000, category: 'mobile', images: ['https://images.unsplash.com/photo-1692111875257-374b1f94de50?w=400'] },
    { id: 8, name: 'MacBook Air M2', price: 185000, category: 'laptop', images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400'] },
    { id: 9, name: 'Samsung S24+', price: 135000, category: 'mobile', images: ['https://images.unsplash.com/photo-1701554284570-350237b96164?w=400'] },
    { id: 10, name: 'HP Omen 16 Gaming', price: 225000, category: 'laptop', images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'] },
    { id: 11, name: 'OnePlus 12', price: 115000, category: 'mobile', images: ['https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400'] },
    { id: 12, name: 'Lenovo Legion Pro 5', price: 245000, category: 'laptop', images: ['https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400'] }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render products by category or all
function renderProducts(containerId, category = '') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    const filtered = category ? products.filter(p => p.category === category) : products;
    
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openLightbox(product.id);
        card.innerHTML = `
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">Rs ${product.price.toLocaleString()}</div>
                <button class="add-btn" onclick="addToCart(${product.id}, event)">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
    updateCartCount();
}

// Lightbox Gallery (like talhareviews.store)
function openLightbox(productId) {
    const product = products.find(p => p.id === productId);
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-overlay" onclick="closeLightbox()">
            <div class="lightbox-content" onclick="event.stopPropagation()">
                <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
                <img src="${product.images[0]}" id="lightbox-img" data-product-id="${product.id}" alt="${product.name}">
                <div class="lightbox-thumbs">
                    ${product.images.map((img, i) => 
                        `<img src="${img}" onclick="changeLightboxImg(${productId}, ${i})" class="thumb">`
                    ).join('')}
                </div>
                <div class="lightbox-info">
                    <h3>${product.name}</h3>
                    <div class="price">Rs ${product.price.toLocaleString()}</div>
                    <button class="add-btn" onclick="addToCart(${product.id}, event)">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(lightbox);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) lightbox.remove();
}

function changeLightboxImg(productId, index) {
    const img = document.getElementById('lightbox-img');
    const product = products.find(p => p.id === productId);
    img.src = product.images[index];
}

// Cart Functions
function addToCart(id, event) {
    event.stopPropagation();
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    const btn = event.target;
    const original = btn.textContent;
    btn.textContent = 'Added! ✓';
    btn.style.background = '#10b981';
    setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
    }, 1500);
}

function updateCartCount() {
    document.querySelectorAll('.cart-count').forEach(count => {
        count.textContent = `Cart: ${cart.length}`;
    });
}

function searchProducts() {
    const query = document.getElementById('search')?.value || '';
    renderProducts('product-grid', '');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts('mobile-grid', 'mobile');
    renderProducts('laptop-grid', 'laptop');
    if (document.getElementById('product-grid')) renderProducts('product-grid');
    
    const searchBtn = document.querySelector('.search-bar button');
    if (searchBtn) searchBtn.addEventListener('click', searchProducts);
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    updateCartCount();
});

window.addToCart = addToCart;
window.searchProducts = searchProducts;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.changeLightboxImg = changeLightboxImg;
