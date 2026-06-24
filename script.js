let allProducts = [];


async function loadProducts() {
    try {
        const response = await fetch('assets/ProductsList/products.json');
        allProducts = await response.json();
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}


function displayProducts(products) {
    const gridContainer = document.getElementById('productsGrid');
    const noResultsDiv = document.getElementById('noResults');
    const resultCount = document.getElementById('resultCount');

    
    gridContainer.innerHTML = '';

    
    if (products.length === 0) {
        noResultsDiv.style.display = 'block';
        resultCount.textContent = 0;
        return;
    }

    noResultsDiv.style.display = 'none';
    resultCount.textContent = products.length;


    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <p class="product-name">${product.name}</p>
                <p class="product-price">Rs. ${Number(product.price).toLocaleString()}</p>
            </div>
        `;

        gridContainer.appendChild(productCard);
    });
}


function filterAndSortProducts() {
    
    const searchValue = document.getElementById('searchInput').value.toLowerCase();
    const categoryValue = document.getElementById('categorySelect').value;
    const sortValue = document.getElementById('sortSelect').value;

    
    let filtered = allProducts.filter(product => {
        return product.name.toLowerCase().includes(searchValue);
    });

    
    if (categoryValue) {
        filtered = filtered.filter(product => {
            return product.category === categoryValue;
        });
    }

    
    if (sortValue === 'low-to-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'high-to-low') {
        filtered.sort((a, b) => b.price - a.price);
    }

    
    displayProducts(filtered);
}


document.addEventListener('DOMContentLoaded', () => {
    
    loadProducts();

    
    document.getElementById('searchInput').addEventListener('input', filterAndSortProducts);
    document.getElementById('categorySelect').addEventListener('change', filterAndSortProducts);
    document.getElementById('sortSelect').addEventListener('change', filterAndSortProducts);
});
