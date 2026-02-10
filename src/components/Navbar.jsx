import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, User, Moon, Sun, Menu } from 'lucide-react';

const Navbar = ({ cartCount, onOpenCart, theme, onToggleTheme }) => {
    return (
        <nav className="glass" style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <div className="container flex justify-between items-center" style={{ width: '100%' }}>
                <div className="flex items-center gap-8">
                    <Menu className="mobile-only" style={{ display: 'none' }} />
                    <Link to="/" style={{
                        fontSize: '1.8rem',
                        fontWeight: '800',
                        fontFamily: 'Outfit',
                        letterSpacing: '1px',
                        color: 'var(--text-main)'
                    }}>
                        LUXE<span style={{ color: 'var(--accent)' }}>MART</span>
                    </Link>
                    <div className="nav-links flex gap-6" style={{ marginLeft: '2rem' }}>
                        <Link to="/collection" className="hover-link">Collection</Link>
                        <Link to="/" className="hover-link">About</Link>
                        <Link to="/contact" className="hover-link">Contact</Link>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button onClick={onToggleTheme} className="icon-btn theme-toggle">
                        {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
                    </button>
                    <div className="search-bar hide-mobile" style={{ position: 'relative' }}>
                        <Search size={20} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search elegance..."
                            style={{
                                padding: '8px 12px 8px 36px',
                                borderRadius: '20px',
                                border: '1px solid var(--glass-border)',
                                background: 'rgba(0,0,0,0.05)',
                                color: 'var(--text-main)',
                                width: '180px'
                            }}
                        />
                    </div>
                    <button onClick={onOpenCart} className="icon-btn basket" style={{ position: 'relative' }}>
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="cart-badge">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button className="icon-btn user-profile">
                        <User size={24} />
                    </button>
                </div>
            </div>
            <style>{`
        .hover-link {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-main);
          opacity: 0.8;
          position: relative;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .hover-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background: var(--accent);
          transition: width 0.3s ease;
        }
        .hover-link:hover {
          opacity: 1;
        }
        .hover-link:hover:after {
          width: 100%;
        }
        .icon-btn {
          color: var(--text-main);
          padding: 8px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-btn:hover {
          background: rgba(0,0,0,0.05);
          color: var(--accent);
        }
        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: var(--accent);
          color: white;
          font-size: 10px;
          min-width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-weight: 800;
          border: 2px solid var(--bg-main);
        }
        @media (max-width: 768px) {
          .nav-links, .hide-mobile { display: none; }
          .mobile-only { display: block !important; cursor: pointer; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
