import React, { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown, Grid, List as ListIcon } from 'lucide-react';

const Collection = ({ addToCart, toggleWishlist, wishlist }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('newest');
    const categories = ['All', 'Watches', 'Fashion', 'Accessories', 'Tech'];

    const filteredProducts = useMemo(() => {
        let result = products;
        if (activeCategory !== 'All') {
            result = products.filter(p => p.category === activeCategory);
        }

        if (sortOrder === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
        if (sortOrder === 'price-high') result = [...result].sort((a, b) => b.price - a.price);

        return result;
    }, [activeCategory, sortOrder]);

    return (
        <div className="collection-page container py-large">
            <div className="collection-header mb-12">
                <h1 className="section-title">Exclusive Collection</h1>
                <p className="opacity-60">Discover our full range of masterfully crafted pieces.</p>
            </div>

            <div className="collection-controls flex justify-between items-center mb-12 glass p-6">
                <div className="flex gap-4">
                    <div className="filter-group flex gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="sort-dropdown flex items-center gap-2">
                        <span className="opacity-50 text-sm">Sort by:</span>
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="glass-select"
                        >
                            <option value="newest">Newest First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                    <div className="view-toggle flex gap-2">
                        <button className="icon-btn active"><Grid size={18} /></button>
                        <button className="icon-btn"><ListIcon size={18} /></button>
                    </div>
                </div>
            </div>

            <div className="product-grid grid">
                {filteredProducts.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                        toggleWishlist={toggleWishlist}
                        wishlist={wishlist}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="empty-state text-center py-20">
                    <p className="opacity-50">No pieces found in this category.</p>
                </div>
            )}

            <style>{`
        .collection-page { margin-top: 4rem; }
        .filter-chip {
          padding: 8px 20px;
          border-radius: 30px;
          border: 1px solid var(--glass-border);
          font-weight: 500;
          color: var(--text-main);
          background: transparent;
          cursor: pointer;
        }
        .filter-chip.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        
        .glass-select {
          background: transparent;
          border: none;
          color: var(--text-main);
          font-weight: 700;
          cursor: pointer;
          outline: none;
          padding: 5px;
        }
        
        .product-grid {
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 3rem;
        }
        
        .icon-btn { border: none; background: none; color: var(--text-main); cursor: pointer; padding: 5px; border-radius: 5px; }
        .icon-btn:hover { background: rgba(0,0,0,0.05); }
        .icon-btn.active { color: var(--accent); }

        @media (max-width: 768px) {
          .collection-controls { flex-direction: column; gap: 2rem; align-items: flex-start; }
          .filter-group { flex-wrap: wrap; }
        }
      `}</style>
        </div>
    );
};

export default Collection;
