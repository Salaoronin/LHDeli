const ADMIN_PASSWORD = 'LHADMIN2026';

const adminLoginSection = document.getElementById('adminLoginSection');
const adminPanelSection = document.getElementById('adminPanel');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminLoginMessage = document.getElementById('adminLoginMessage');
const inventoryContainer = document.getElementById('inventoryContainer');
const storeDirectory = document.getElementById('storeDirectory');
const logoutAdminButton = document.getElementById('logoutAdmin');

async function refreshAdminPanel() {
    const data = await loadProductData();
    renderInventory(data.products || []);
    renderStoreDirectory(data.stores || []);
}

function renderInventory(products) {
    if (!inventoryContainer) return;
    inventoryContainer.innerHTML = `
        <table class="inventory-table">
            <thead>
                <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Current Stock</th>
                    <th>Update Stock</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${products.map(product => `
                    <tr>
                        <td>${product.name}</td>
                        <td>${product.category}</td>
                        <td>${product.stock}</td>
                        <td><input type="number" min="0" value="${product.stock === 'Available' ? 10 : product.stock}" class="stock-input" data-id="${product.id}"></td>
                        <td><button class="btn btn-secondary update-stock" data-id="${product.id}">Save</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderStoreDirectory(stores) {
    if (!storeDirectory) return;
    if (!stores.length) {
        storeDirectory.innerHTML = '<p>No store directory items available.</p>';
        return;
    }

    storeDirectory.innerHTML = `
        <div class="store-grid">
            ${stores.map(store => `
                <div class="store-card">
                    <h3>${store.name}</h3>
                    <p>${store.address}</p>
                    <p><strong>Phone:</strong> ${store.phone}</p>
                    <p><strong>Hours:</strong> ${store.hours}</p>
                </div>
            `).join('')}
        </div>
    `;
}

function showAdminPanel() {
    if (adminLoginSection) adminLoginSection.classList.add('hidden');
    if (adminPanelSection) adminPanelSection.classList.remove('hidden');
    refreshAdminPanel();
}

function hideAdminPanel() {
    if (adminLoginSection) adminLoginSection.classList.remove('hidden');
    if (adminPanelSection) adminPanelSection.classList.add('hidden');
}

if (isAdminAuthenticated()) {
    showAdminPanel();
}

adminLoginForm?.addEventListener('submit', function (event) {
    event.preventDefault();
    const passwordInput = document.getElementById('adminPassword');
    const password = passwordInput ? passwordInput.value.trim() : '';

    if (password === ADMIN_PASSWORD) {
        setAdminAuthenticated(true);
        showAdminPanel();
        adminLoginMessage.textContent = '';
    } else {
        adminLoginMessage.textContent = 'Invalid password. Please try again.';
        adminLoginMessage.style.color = '#d32f2f';
    }
});

logoutAdminButton?.addEventListener('click', function () {
    setAdminAuthenticated(false);
    hideAdminPanel();
    if (adminLoginMessage) {
        adminLoginMessage.textContent = 'Logged out. Enter admin password to continue.';
        adminLoginMessage.style.color = '#333';
    }
});

document.addEventListener('click', function (event) {
    const updateButton = event.target.closest('.update-stock');
    if (!updateButton) return;

    const id = parseInt(updateButton.dataset.id, 10);
    if (Number.isNaN(id)) return;

    const input = document.querySelector(`.stock-input[data-id="${id}"]`);
    if (!input) return;
    const newValue = parseInt(input.value, 10);
    if (Number.isNaN(newValue) || newValue < 0) return;

    const stockValue = newValue === 0 ? 'Out of Stock' : newValue;
    saveInventoryOverride(id, stockValue);
    refreshAdminPanel();
});
