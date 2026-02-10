import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, addToCart, toggleWishlist, wishlist = [] }) => {
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="product-card"
    >
      <div className="img-container">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
        >
          <Heart size={20} fill={isWishlisted ? 'var(--accent)' : 'none'} color={isWishlisted ? 'var(--accent)' : 'currentColor'} />
        </button>
        <button
          className="quick-add"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={20} style={{ marginRight: '8px' }} />
          Add to Cart
        </button>
      </div>
      <div className="product-info">
        <span className="category">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="name">{product.name}</h3>
        </Link>
        <p className="price">${product.price.toLocaleString()}</p>
      </div>

      <style>{`
        .product-card {
          border-radius: var(--border-radius);
          overflow: hidden;
          transition: var(--transition-slow);
          background: var(--bg-card);
          box-shadow: var(--shadow-sm);
        }
        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-lg);
        }
        .img-container {
          position: relative;
          height: 350px;
          overflow: hidden;
        }
        .img-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }
        .product-card:hover .img-container img {
          transform: scale(1.1);
        }
        .wishlist-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: white;
          padding: 8px;
          border-radius: 50%;
          color: #333;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.3s ease;
          z-index: 10;
        }
        .product-card:hover .wishlist-btn {
          opacity: 1;
          transform: translateY(0);
        }
        .wishlist-btn.active {
          opacity: 1;
          transform: translateY(0);
          color: var(--accent);
        }
        .quick-add {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--primary);
          color: white;
          padding: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          transform: translateY(100%);
          transition: transform 0.3s ease;
          border: none;
          cursor: pointer;
        }
        .product-card:hover .quick-add {
          transform: translateY(0);
        }
        .product-info {
          padding: 1.5rem;
        }
        .category {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }
        .name {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
          color: var(--text-main);
        }
        .price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;
