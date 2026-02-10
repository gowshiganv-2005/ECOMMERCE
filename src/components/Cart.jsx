import React from 'react';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = ({ items, onClose, onRemove, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <motion.div
        className="cart-drawer"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-header flex justify-between items-center">
          <h3>Your Selection ({items.length})</h3>
          <button onClick={onClose} className="close-btn"><X size={24} /></button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Your collection is empty.</p>
              <button onClick={onClose} className="primary-btn-outline">Start Shopping</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item flex gap-4">
                <div className="item-img">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="item-info flex-1">
                  <div className="flex justify-between">
                    <h4>{item.name}</h4>
                    <button onClick={() => onRemove(item.id)} className="remove-btn">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="item-price">${item.price.toLocaleString()}</p>
                  <div className="quantity-controls flex items-center gap-4">
                    <button onClick={() => onUpdateQuantity(item.id, -1)} disabled={item.quantity <= 1}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, 1)}><Plus size={16} /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="flex justify-between mb-4">
              <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Subtotal</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>${subtotal.toLocaleString()}</span>
            </div>
            <p style={{ fontSize: '0.85rem', opacity: 0.6, marginBottom: '2rem' }}>Shipping and taxes calculated at checkout.</p>
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout <ArrowRight size={20} />
            </button>
          </div>
        )}
      </motion.div>

      <style>{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 2000;
          display: flex;
          justify-content: flex-end;
        }
        .cart-drawer {
          width: 500px;
          height: 100%;
          background: var(--bg-main);
          box-shadow: -10px 0 50px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          padding: 2rem;
        }
        .cart-header {
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--glass-border);
        }
        .cart-header h3 { font-size: 1.5rem; }
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 2rem 0;
        }
        .empty-cart {
          text-align: center;
          margin-top: 4rem;
        }
        .empty-cart p { margin-bottom: 2rem; opacity: 0.7; }
        .primary-btn-outline {
          border: 1px solid var(--accent);
          color: var(--accent);
          padding: 12px 24px;
          border-radius: 30px;
          font-weight: 700;
        }
        .cart-item {
          margin-bottom: 2rem;
        }
        .item-img {
          width: 100px;
          height: 120px;
          border-radius: 8px;
          overflow: hidden;
        }
        .item-img img { width: 100%; height: 100%; object-fit: cover; }
        .item-info h4 { margin-bottom: 0.5rem; font-size: 1rem; color: var(--text-main); }
        .item-price { font-weight: 700; color: var(--accent); margin-bottom: 1rem; }
        .quantity-controls {
          background: var(--secondary);
          width: fit-content;
          padding: 8px 16px;
          border-radius: 20px;
        }
        .quantity-controls button { border: none; background: none; color: var(--text-main); cursor: pointer; }
        .quantity-controls button:disabled { opacity: 0.3; cursor: not-allowed; }
        .remove-btn { color: #ff4444; opacity: 0.7; border: none; background: none; cursor: pointer; }
        .remove-btn:hover { opacity: 1; }
        .close-btn { border: none; background: none; color: var(--text-main); cursor: pointer; }
        .cart-footer {
          padding-top: 2rem;
          border-top: 1px solid var(--glass-border);
        }
        .checkout-btn {
          width: 100%;
          background: var(--primary);
          color: white;
          padding: 20px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          cursor: pointer;
        }
        .checkout-btn:hover {
          background: var(--accent);
          transform: scale(1.02);
        }
        @media (max-width: 600px) {
          .cart-drawer { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
