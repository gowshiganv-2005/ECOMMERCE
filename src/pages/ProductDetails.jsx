import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import {
    ShoppingBag, Star, ShieldCheck, RefreshCw,
    Truck, Heart, Share2, Info, CheckCircle,
    ChevronRight, PlayCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetails = ({ addToCart }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.id === parseInt(id));
    const [activeImg, setActiveImg] = useState(product?.image);
    const [activeTab, setActiveTab] = useState('details');

    if (!product) return <div className="container py-large">Product not found.</div>;

    const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

    return (
        <div className="product-details-page">
            <div className="product-details-main container py-large">
                <div className="grid main-grid" style={{ gridTemplateColumns: '1.2fr 1fr', gap: '5rem' }}>
                    {/* Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="gallery"
                    >
                        <div className="main-img">
                            <img src={activeImg} alt={product.name} />
                            <button className="video-trigger"><PlayCircle size={40} /> <span>Watch Close-up</span></button>
                        </div>
                        <div className="thumbnails flex gap-4 mt-6">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className={`thumb ${activeImg === product.image ? 'active' : ''}`}
                                    onClick={() => setActiveImg(product.image)}
                                >
                                    <img src={product.image} alt="" />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="info"
                    >
                        <div className="breadcrumb flex gap-2 items-center mb-4 opacity-50">
                            <span onClick={() => navigate('/')} className="cursor-pointer">Home</span>
                            <ChevronRight size={14} />
                            <span>{product.category}</span>
                        </div>

                        <span className="category-label">{product.category}</span>
                        <h1 className="product-title">{product.name}</h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="var(--accent)" color="var(--accent)" />)}
                            </div>
                            <span className="review-count">48 Reviews</span>
                            <span className="stock-label"><CheckCircle size={14} /> In Stock</span>
                        </div>

                        <p className="price-tag">${product.price.toLocaleString()}</p>
                        <p className="description">{product.description}</p>

                        <div className="features-list">
                            <h4>Product Highlights</h4>
                            <ul>
                                {product.features.map((f, i) => (
                                    <li key={i}><ShieldCheck size={18} color="var(--accent)" /> {f}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="action-btns flex gap-4 mt-8">
                            <button
                                className="primary-btn flex-1"
                                onClick={() => addToCart(product)}
                            >
                                <ShoppingBag size={20} /> Add to Collection
                            </button>
                            <button className="icon-btn-outline"><Heart size={24} /></button>
                            <button className="icon-btn-outline"><Share2 size={24} /></button>
                        </div>

                        <div className="trust-badges mt-12 grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div className="flex items-center gap-3">
                                <Truck size={24} color="var(--accent)" />
                                <div>
                                    <p style={{ fontWeight: 600 }}>Free Shipping</p>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Complimentary global delivery</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <RefreshCw size={24} color="var(--accent)" />
                                <div>
                                    <p style={{ fontWeight: 600 }}>Easy Returns</p>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>30-day effortless exchange</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Product Tabs (New) */}
            <section className="product-tabs py-large border-t border-b">
                <div className="container">
                    <div className="tab-nav flex gap-12 border-b mb-12">
                        {['Details', 'Specifications', 'Care Instructions', 'Reviews'].map(tab => (
                            <button
                                key={tab}
                                className={`tab-btn ${activeTab === tab.toLowerCase() ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.toLowerCase())}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="tab-content">
                        {activeTab === 'details' && (
                            <div className="animate-fade-in">
                                <h3 className="mb-4">Elegance in Every Fiber</h3>
                                <p className="mb-6 opacity-70 leading-relaxed">Designed for the modern connoisseur, this piece represents the pinnacle of our craftsmanship. We utilize only the finest materials sourced from sustainable partners across Europe and Asia.</p>
                                <img src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1200" alt="Detail" style={{ borderRadius: '20px', width: '100%', height: '400px', objectFit: 'cover' }} />
                            </div>
                        )}
                        {activeTab === 'specifications' && (
                            <div className="grid grid-cols-2 gap-8 animate-fade-in">
                                <div className="spec-item"><span className="lbl">Material:</span> <span className="val">Premium Grade A+ Sourced</span></div>
                                <div className="spec-item"><span className="lbl">Dimensions:</span> <span className="val">Standard Collection Fit</span></div>
                                <div className="spec-item"><span className="lbl">Weight:</span> <span className="val">Ergonomic Lightweight</span></div>
                                <div className="spec-item"><span className="lbl">Warranty:</span> <span className="val">2-Year International</span></div>
                            </div>
                        )}
                        {activeTab === 'care instructions' && (
                            <ul className="flex flex-col gap-4 animate-fade-in">
                                <li>• Clean with a soft, dry cloth only.</li>
                                <li>• Avoid contact with abrasive surfaces.</li>
                                <li>• Store in the provided luxury dust bag.</li>
                                <li>• Keep away from direct sunlight for extended periods.</li>
                            </ul>
                        )}
                        {activeTab === 'reviews' && (
                            <div className="reviews-tab animate-fade-in">
                                <div className="rating-summary flex items-center gap-8 mb-12">
                                    <div className="big-rating">4.9<span>/5</span></div>
                                    <div>
                                        <div className="flex mb-2">
                                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} fill="var(--accent)" color="var(--accent)" />)}
                                        </div>
                                        <p className="opacity-60">Based on 48 verified purchases</p>
                                    </div>
                                </div>
                                {/* Sample Review */}
                                <div className="review-item border-t py-8">
                                    <div className="flex justify-between mb-4">
                                        <h5 className="font-bold">Exceptional Quality</h5>
                                        <span className="opacity-40">2 months ago</span>
                                    </div>
                                    <p className="opacity-70">"I'm thoroughly impressed with the attention to detail. This isn't just a product; it's a statement piece. Highly recommended for anyone valuing quality over quantity."</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Related Products */}
            <section className="related-products container py-large">
                <div className="section-header mb-12">
                    <span className="section-subtitle">Complete the look</span>
                    <h2 className="section-title">You May Also Like</h2>
                </div>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
                    {relatedProducts.map(p => (
                        <ProductCard key={p.id} product={p} addToCart={addToCart} />
                    ))}
                </div>
            </section>

            <style>{`
        .cursor-pointer { cursor: pointer; }
        .border-t { border-top: 1px solid var(--glass-border); }
        .border-b { border-bottom: 1px solid var(--glass-border); }
        .grid-cols-2 { display: grid; grid-template-columns: 1fr 1fr; }
        
        .main-img {
          height: 700px;
          border-radius: 30px;
          overflow: hidden;
          background: var(--secondary);
          position: relative;
        }
        .video-trigger {
          position: absolute;
          bottom: 30px;
          left: 30px;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          padding: 12px 24px;
          border-radius: 40px;
          color: white;
          display: flex;
          items-center;
          gap: 12px;
          border: 1px solid rgba(255,255,255,0.3);
        }
        .main-img img { width: 100%; height: 100%; object-fit: cover; }
        .thumb {
          width: 90px;
          height: 110px;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
        }
        .thumb.active { border-color: var(--accent); }
        .thumb img { width: 100%; height: 100%; object-fit: cover; }
        
        .review-count { font-size: 0.95rem; text-decoration: underline; opacity: 0.6; cursor: pointer; }
        .stock-label { font-size: 0.85rem; color: #10b981; font-weight: 600; display: flex; items-center; gap: 4px; border: 1px solid #10b981; padding: 4px 10px; border-radius: 20px; }
        
        .category-label { text-transform: uppercase; letter-spacing: 2px; font-weight: 700; color: var(--accent); font-size: 0.9rem; }
        .product-title { font-size: 4rem; margin: 1rem 0; line-height: 1.1; font-family: 'Outfit'; }
        .price-tag { font-size: 2.5rem; font-weight: 700; color: var(--text-main); margin-bottom: 2rem; }
        .description { font-size: 1.2rem; line-height: 1.8; opacity: 0.8; margin-bottom: 3rem; }
        
        .features-list h4 { margin-bottom: 1.5rem; font-size: 1.2rem; }
        .features-list ul { display: grid; grid-template-columns: 1fr; gap: 1.2rem; }
        .features-list li { display: flex; align-items: center; gap: 12px; font-weight: 500; font-size: 1.1rem; }
        
        .icon-btn-outline { padding: 16px; border-radius: 50%; border: 1px solid var(--glass-border); color: var(--text-main); }
        .icon-btn-outline:hover { background: rgba(0,0,0,0.05); color: var(--accent); }

        .tab-btn { padding: 1rem 0; font-weight: 700; font-size: 1.1rem; opacity: 0.4; border-bottom: 3px solid transparent; color: var(--text-main); }
        .tab-btn.active { opacity: 1; border-color: var(--accent); }
        
        .spec-item { padding: 1.5rem; background: var(--secondary); border-radius: 12px; }
        .spec-item .lbl { font-weight: 700; margin-right: 10px; opacity: 0.5; }
        .spec-item .val { font-weight: 600; }
        
        .big-rating { font-size: 4rem; font-weight: 800; color: var(--accent); font-family: 'Outfit'; }
        .big-rating span { font-size: 1.5rem; color: var(--text-muted); opacity: 0.5; }

        .animate-fade-in { animation: fadeIn 0.5s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 1024px) {
          .main-grid { grid-template-columns: 1fr; gap: 4rem; }
          .main-img { height: 500px; }
        }
        @media (max-width: 768px) {
          .product-title { font-size: 2.8rem; }
          .price-tag { font-size: 2rem; }
          .tab-nav { gap: 1.5rem; overflow-x: auto; padding-bottom: 1rem; }
          .grid-cols-2 { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
};

export default ProductDetails;
