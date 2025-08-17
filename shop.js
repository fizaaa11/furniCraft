
const cartBtn = document.getElementById('cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');



let cart = [];
function init() {

    cartBtn?.addEventListener('click', toggleCart);
    closeCartBtn?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);
    mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
   
   
    document.addEventListener('click', function (e) {
        const addBtn = e.target.closest('.add-to-cart');
        if (addBtn) {
            addToCart({ currentTarget: addBtn, preventDefault: () => {} });
        }
    });

    
    cartItemsContainer.addEventListener('click', function (e) {
        const removeBtn = e.target.closest('.cart-item-remove');
        if (removeBtn) {
            const id = String(removeBtn.dataset.id);
            removeFromCart(id);
        }
    });

    // Load cart and render
    loadCart();
    updateCartUI();
}

// Toggle Cart
function toggleCart() {
    cartOverlay.classList.toggle('active');
    cartSidebar.classList.toggle('active');
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
}

// Add to Cart
function addToCart(e) {
    const btn = e.currentTarget;
    if (!btn) return;

    const id = String(btn.dataset.id ?? '').trim();
    const name = btn.dataset.name || 'Product';
    const price = parseFloat(btn.dataset.price) || 0;
    const image = btn.dataset.image || 'https://placehold.co/200x200';

    if (!id) {
        console.warn('addToCart: button has no data-id', btn);
        return;
    }

    const existingItem = cart.find(item => String(item.id) === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }

    saveCart();
    updateCartUI();

    // small feedback
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    setTimeout(() => { btn.textContent = originalText; }, 900);
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => String(item.id) !== String(id));
    saveCart();
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((total, item) => total + (item.quantity || 0), 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty</p>
            </div>
        `;
        cartTotal.textContent = '$0';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        html += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" />
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Save Cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load Cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        try {
            const parsed = JSON.parse(savedCart);
            cart = Array.isArray(parsed) ? parsed.map(it => ({ ...it, id: String(it.id) })) : [];
        } catch {
            cart = [];
        }
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Initialize the app
document.addEventListener('DOMContentLoaded', init);
