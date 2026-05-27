let allProducts = [];

async function loadCatalog(){
    try {
        const data = await loadProductData();
        allProducts = data.products || [];
        displayProducts(allProducts);
    } catch (error) {
        const container = document.getElementById('catalogContainer');
        if (container) {
            container.innerHTML = '<p class="error">Unable to load catalog. Please open this site from a web server or try again later.</p>';
        }
        console.error('Failed to load catalog:', error);
    }
}

function displayProducts(products){
    const container = document.getElementById('catalogContainer');
    if (!container) return;

    if (!products || products.length === 0) {
        container.innerHTML = '<p class="error">No products match your search or selected category.</p>';
        return;
    }

    container.innerHTML = '';
    products.forEach(product => {
        const disabled = product.stock === 'Out of Stock' ? 'disabled' : '';
        container.innerHTML += `
            <a href="detail.html?id=${product.id}" class="card-link">
                <div class="card">
                    <img src="${product.image}" alt="${product.name}">
                    <div class="card-content">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <p class="price">₱${product.price}</p>
                        <p><strong>Stock:</strong> ${product.stock}</p>
                        <span class="btn btn-secondary">View Details</span>
                    </div>
                </div>
            </a>
        `;
    });
}

document.addEventListener('click', function(e){
    if (e.target.classList.contains('filter-btn')) {
        const category = e.target.dataset.category;
        if (category === 'All') {
            displayProducts(allProducts);
        } else {
            const filtered = allProducts.filter(product => product.category === category);
            displayProducts(filtered);
        }
    }
});

const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function(){
        const value = this.value.toLowerCase();
        const filtered = allProducts.filter(product => product.name.toLowerCase().includes(value));
        displayProducts(filtered);
    });
}

loadCatalog();