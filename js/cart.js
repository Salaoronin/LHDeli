const CART_KEY = 'lhDeliCart';
const INVENTORY_KEY = 'lhDeliInventory';
const ADMIN_KEY = 'lhDeliAdmin';

async function fetchDataJson() {
    const response = await fetch('/data/data.json').catch(async () => {
        return fetch('data/data.json');
    });

    if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    return response.json();
}

async function loadProductData() {
    const data = await fetchDataJson();
    const inventoryOverrides = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '{}');
    const products = (data.products || []).map(product => ({
        ...product,
        stock: inventoryOverrides[product.id] !== undefined ? inventoryOverrides[product.id] : product.stock
    }));
    return {
        ...data,
        products
    };
}

async function getProductById(id) {
    const data = await loadProductData();
    return (data.products || []).find(item => item.id === id);
}

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartItemCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartCount() {
    const count = getCartItemCount();
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

async function getCartDetails() {
    const cart = getCart();
    const data = await loadProductData();
    const products = data.products || [];
    return cart.map(item => {
        const product = products.find(product => product.id === item.id);
        return product ? {
            ...product,
            quantity: item.quantity,
            total: item.quantity * product.price
        } : null;
    }).filter(Boolean);
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity });
    }
    saveCart(cart);
    updateCartCount();
}

function removeCartItem(productId) {
    const cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
}

function clearCart() {
    saveCart([]);
    updateCartCount();
}

function saveInventoryOverride(productId, stock) {
    const overrides = JSON.parse(localStorage.getItem(INVENTORY_KEY) || '{}');
    overrides[productId] = stock;
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(overrides));
}

function getSavedInventory() {
    return JSON.parse(localStorage.getItem(INVENTORY_KEY) || '{}');
}

function setAdminAuthenticated(value) {
    sessionStorage.setItem(ADMIN_KEY, value ? 'true' : 'false');
}

function isAdminAuthenticated() {
    return sessionStorage.getItem(ADMIN_KEY) === 'true';
}

window.addEventListener('DOMContentLoaded', updateCartCount);

document.addEventListener('click', function (e) {
    const addButton = e.target.closest('.add-to-cart');
    if (!addButton) return;
    e.preventDefault();
    const id = parseInt(addButton.dataset.id, 10);
    if (Number.isNaN(id)) return;
    addToCart(id);
    addButton.textContent = 'Added';
    addButton.disabled = true;
    setTimeout(() => {
        if (addButton) {
            addButton.textContent = 'Add to Cart';
            addButton.disabled = false;
        }
    }, 1200);
});

window.getCartDetails = getCartDetails;
window.clearCart = clearCart;
window.updateCartCount = updateCartCount;
window.loadProductData = loadProductData;
window.saveInventoryOverride = saveInventoryOverride;
window.isAdminAuthenticated = isAdminAuthenticated;
window.setAdminAuthenticated = setAdminAuthenticated;
window.getSavedInventory = getSavedInventory;
