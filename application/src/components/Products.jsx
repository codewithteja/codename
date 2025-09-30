import React, { useEffect, useState } from 'react';

const Products = ({ onAddToCart }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await fetch('https://fakestoreapi.com/products');
                const data = await res.json();
                setProducts(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        const fetchCategories = async () => {
            try {
                const res = await fetch('https://fakestoreapi.com/products/categories');
                const data = await res.json();
                setCategories(data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchProducts();
        fetchCategories();
    }, []);

    // Filter products based on search, category and price
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesMin = minPrice === '' || product.price >= parseFloat(minPrice);
        const matchesMax = maxPrice === '' || product.price <= parseFloat(maxPrice);
        return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });

    if (loading) return <p>Loading products...</p>;

    return (
        <main style={{ padding: '20px' }}>
            <header style={{ marginBottom: '1rem' }}>
                <input
                    type="search"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: '8px', width: '100%', marginBottom: '1rem' }}
                />

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>
                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Min Price"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        min="0"
                        style={{ width: '100px' }}
                    />

                    <input
                        type="number"
                        placeholder="Max Price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        min="0"
                        style={{ width: '100px' }}
                    />
                </div>
            </header>

            {filteredProducts.length === 0 ? (
                <p>No products found matching your criteria.</p>
            ) : (
                <ul
                    aria-label="Product list"
                    style={{
                        listStyle: 'none',
                        padding: 0,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                        gap: '20px',
                    }}
                >
                    {filteredProducts.map(product => (
                        <li
                            key={product.id}
                            style={{
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                padding: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        >
                            <h3 title={product.title} style={{ textAlign: 'center' }}>
                                {product.title.length > 50
                                    ? `${product.title.slice(0, 50)}...`
                                    : product.title}
                            </h3>
                            <img
                                src={product.image}
                                alt={product.title}
                                style={{ width: 120, height: 120, objectFit: 'contain' }}
                                loading="lazy"
                            />
                            <p>
                                <strong>Price:</strong> ${product.price.toFixed(2)}
                            </p>
                            <p style={{ textAlign: 'center', color: '#555' }}>
                                {product.description.length > 100
                                    ? `${product.description.slice(0, 100)}...`
                                    : product.description}
                            </p>
                            <button
                                onClick={() => onAddToCart(product)}
                                style={{
                                    marginTop: 'auto',
                                    padding: '10px',
                                    width: '100%',
                                    cursor: 'pointer',
                                    backgroundColor: '#007bff',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: 4,
                                }}
                            >
                                 Add to Cart
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
};

export default Products;
