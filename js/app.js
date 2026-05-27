async function loadFeaturedProducts(){
    try {
        const response = await fetch('/data/data.json').catch(async () => {
            // Fallback for environments where absolute-from-server-root paths don't work
            return fetch('data/data.json');
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const container = document.getElementById('featuredContainer');
        if (!container) return;

        container.innerHTML = '';
        data.featuredProducts.forEach(product => {
            container.innerHTML += `
                <a href="detail.html?id=${product.id}" class="card-link">
                    <div class="card">
                        <img src="${product.image}" alt="${product.name}">
                        <div class="card-content">
                            <h3>${product.name}</h3>
                            <p>${product.description}</p>
                            <p class="price">₱${product.price}</p>
                            <span class="btn btn-secondary">View Details</span>
                        </div>
                    </div>
                </a>
            `;
        });
    } catch (error) {
        const container = document.getElementById('featuredContainer');
        if (container) {
            container.innerHTML = '<p class="error">Unable to load featured products. Please open this site from a web server or try again later.</p>';
        }
        console.error('Failed to load featured products:', error);
    }
}

loadFeaturedProducts();