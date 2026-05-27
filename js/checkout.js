async function renderCheckout() {
    const container = document.getElementById('checkoutContainer');
    if (!container) return;

    const items = await getCartDetails();
    if (!items.length) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Your cart is empty.</p>
                <a href="catalog.html" class="btn btn-primary">Browse Menu</a>
            </div>
        `;
        return;
    }

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const rows = items.map(item => `
        <tr>
            <td><img src="${item.image}" alt="${item.name}"></td>
            <td>${item.name}</td>
            <td>₱${item.price}</td>
            <td>${item.quantity}</td>
            <td>₱${item.total}</td>
            <td><button class="btn btn-secondary remove-item" data-id="${item.id}">Remove</button></td>
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="checkout-summary">
            <div class="cart-table-wrapper">
                <table class="cart-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
            <div class="checkout-form-card">
                <h3>Order Details</h3>
                <p class="checkout-total">Subtotal: ₱${subtotal}</p>
                <form id="checkoutForm">
                    <label for="customerName">Name</label>
                    <input type="text" id="customerName" name="customerName" required>

                    <label for="customerEmail">Email</label>
                    <input type="email" id="customerEmail" name="customerEmail" required>

                    <label for="customerAddress">Delivery Address</label>
                    <textarea id="customerAddress" name="customerAddress" rows="4" required></textarea>

                    <button class="btn btn-primary" type="submit">Place Order</button>
                </form>
                <p id="checkoutMessage" class="order-message"></p>
            </div>
        </div>
    `;

    const form = document.getElementById('checkoutForm');
    form.addEventListener('submit', handleCheckoutSubmit);

    container.addEventListener('click', async function (event) {
        const removeButton = event.target.closest('.remove-item');
        if (!removeButton) return;
        const id = parseInt(removeButton.dataset.id, 10);
        if (Number.isNaN(id)) return;
        removeCartItem(id);
        await renderCheckout();
    });
}

async function handleCheckoutSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const address = document.getElementById('customerAddress').value.trim();

    if (!name || !email || !address) {
        document.getElementById('checkoutMessage').textContent = 'Please fill in all fields to continue.';
        return;
    }

    clearCart();
    updateCartCount();
    document.getElementById('checkoutMessage').textContent = 'Thank you! Your order has been placed successfully.';
    document.getElementById('checkoutForm').reset();
}

window.addEventListener('DOMContentLoaded', renderCheckout);
