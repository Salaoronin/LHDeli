async function loadDetail() {
    const container = document.getElementById('detailContainer');
    if (!container) return;

    try {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id'), 10);
        if (Number.isNaN(id)) {
            container.innerHTML = '<p class="error">Product not found. Please return to the menu and select an item.</p>';
            return;
        }

        const product = await getProductById(id);
        if (!product) {
            container.innerHTML = '<p class="error">Product not found. Please return to the menu and select an item.</p>';
            return;
        }

        const isDisabled = product.stock === 'Out of Stock' ? 'disabled' : '';

        container.innerHTML = `
            <div class="detail-grid">
                <div class="detail-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="detail-content">
                    <span class="eyebrow">${product.category}</span>
                    <h1>${product.name}</h1>
                    <p class="detail-price">₱${product.price}</p>
                    <p class="detail-description">${product.description}</p>
                    
                    <div class="detail-info">
                        <div class="info-row">
                            <strong>Stock Status:</strong>
                            <span>${product.stock ?? 'N/A'}</span>
                        </div>
                        <div class="info-row">
                            <strong>Ingredients:</strong>
                            <span>${product.ingredients ? product.ingredients.join(', ') : 'N/A'}</span>
                        </div>
                    </div>
                    
                    <div class="nutrition-grid">
                        <div class="nutrition-card">
                            <strong>Calories</strong>
                            <span>${product.nutrition?.calories ?? 'N/A'}</span>
                        </div>
                        <div class="nutrition-card">
                            <strong>Protein</strong>
                            <span>${product.nutrition?.protein ?? 'N/A'}</span>
                        </div>
                        <div class="nutrition-card">
                            <strong>Fat</strong>
                            <span>${product.nutrition?.fat ?? 'N/A'}</span>
                        </div>
                    </div>
                    
                    <div class="detail-actions">
                        <button id="addToCartButton" class="btn btn-primary add-to-cart" data-id="${product.id}" ${isDisabled}>Add to Cart</button>
                        <a href="catalog.html" class="btn btn-secondary">Back to Menu</a>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        container.innerHTML = '<p class="error">Unable to load product details. Please try again later.</p>';
        console.error('Failed to load product details:', error);
    }
}

loadDetail();