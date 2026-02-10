import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import {
  ArrowRight, Star, ShieldCheck, Truck, Quote,
  Instagram, Award, CheckCircle2, Globe, Clock,
  Gem, Heart, Play
} from 'lucide-react';

const Home = ({ addToCart, toggleWishlist, wishlist }) => {
  const navigate = useNavigate();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for joining the elite! Check your inbox for exclusive access.");
    e.target.reset();
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="container flex items-center" style={{ height: '100%' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hero-content"
          >
            <span className="badge">New Collection 2026</span>
            <h1>Redefining Modern <br /><span style={{ color: 'var(--accent)' }}>Elegance</span></h1>
            <p>Discover a curated world of luxury and sophistication. Each piece is crafted to perfection, blending timeless design with contemporary aesthetics.</p>
            <div className="flex gap-4">
              <button className="primary-btn" onClick={() => navigate('/collection')}>Shop Collection <ArrowRight size={18} /></button>
              <button className="secondary-btn" onClick={() => navigate('/collection')}>View Lookbook</button>
            </div>
          </motion.div>
        </div>
        <div className="hero-image-overlay"></div>
      </section>

      {/* 2. Brand Partners Section (Credibility) */}
      <section className="partners py-small">
        <div className="container">
          <div className="flex justify-between items-center opacity-40 grayscale gap-8 flex-wrap">
            <span className="partner-logo">VOGUE</span>
            <span className="partner-logo">FORBES</span>
            <span className="partner-logo">GQ</span>
            <span className="partner-logo">BAZAAR</span>
            <span className="partner-logo">HYPEBEAST</span>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="features container py-large">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
          <div className="feature-item">
            <ShieldCheck size={40} color="var(--accent)" />
            <h4>Guaranteed Quality</h4>
            <p>Every product undergoes rigorous inspection for ultimate quality and durability.</p>
          </div>
          <div className="feature-item">
            <Truck size={40} color="var(--accent)" />
            <h4>Global Concierge</h4>
            <p>Complimentary worldwide shipping on all premium collections over $500.</p>
          </div>
          <div className="feature-item">
            <Star size={40} color="var(--accent)" />
            <h4>Exclusive Design</h4>
            <p>Limited edition pieces designed by world-renowned artisans and designers.</p>
          </div>
        </div>
      </section>

      {/* 4. Category Showcase (New) */}
      <section className="categories container py-large">
        <div className="section-header text-center mb-12">
          <span className="section-subtitle">Curated Departments</span>
          <h2 className="section-title">Shop by Category</h2>
        </div>
        <div className="grid category-grid">
          <div className="category-card large" onClick={() => navigate('/collection')}>
            <img src="https://images.unsplash.com/photo-1511499767350-a1590fdb7358?auto=format&fit=crop&q=80&w=800" alt="Fashion" />
            <div className="cat-info">
              <h3>High Fashion</h3>
              <p>Timeless silhouettes and premium fabrics.</p>
              <button className="text-btn">Explore <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="category-card" onClick={() => navigate('/collection')}>
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800" alt="Tech" />
            <div className="cat-info">
              <h3>Tech Essentials</h3>
              <p>Where functionality meets luxury.</p>
              <button className="text-btn">Shop Now <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="category-card" onClick={() => navigate('/collection')}>
            <img src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&q=80&w=800" alt="Watches" />
            <div className="cat-info">
              <h3>Timeless Watches</h3>
              <p>Precision Swiss movements.</p>
              <button className="text-btn">View All <ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Craftsmanship Story (New) */}
      <section className="craftsmanship py-large">
        <div className="container grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <div className="craft-image-container">
            <img src="https://images.unsplash.com/photo-1558223108-630df9012422?auto=format&fit=crop&q=80&w=1000" alt="Craftsmanship" />
            <div className="experience-badge glass">
              <span className="number">25</span>
              <span className="text">Years of <br />Mastery</span>
            </div>
          </div>
          <div className="craft-content">
            <span className="section-subtitle">Our Heritage</span>
            <h2 className="section-title">The Art of Fine Craftsmanship</h2>
            <p className="mb-6">At LuxeMart, we believe that true luxury lies in the details. Every piece in our collection is a testament to the skill of master artisans who have dedicated their lives to perfecting their craft.</p>
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center gap-4">
                <CheckCircle2 color="var(--accent)" />
                <span>Ethically sourced premium materials</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle2 color="var(--accent)" />
                <span>Traditional techniques with modern precision</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle2 color="var(--accent)" />
                <span>Limited production for true exclusivity</span>
              </div>
            </div>
            <button className="primary-btn" onClick={() => navigate('/contact')}>Discover our Story</button>
          </div>
        </div>
      </section>

      {/* 6. Featured Products Grid */}
      <section className="featured-products container py-large">
        <div className="section-header flex justify-between items-end">
          <div>
            <span className="section-subtitle">Must Haves</span>
            <h2 className="section-title">Editor's Choice</h2>
          </div>
          <button className="view-all" onClick={() => navigate('/collection')}>Explore All <ArrowRight size={16} /></button>
        </div>

        <div className="grid product-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          ))}
        </div>
      </section>

      {/* 7. Special Offer (New) */}
      <section className="special-offer container">
        <div className="offer-card glass-dark overflow-hidden flex items-center">
          <div className="offer-info p-12 flex-1">
            <span className="badge" style={{ background: 'white', color: 'black' }}>Limited Time</span>
            <h2 className="section-title text-white mt-4">The Golden Hour <br />Collection</h2>
            <p className="text-white opacity-70 mb-8 max-width-500">Upgrade your wardrobe with our latest seasonal drop. Exclusive early access for club members.</p>
            <div className="countdown flex gap-8 mb-8">
              <div className="time-item"><span className="val">12</span><span className="lbl">Hours</span></div>
              <div className="time-item"><span className="val">45</span><span className="lbl">Min</span></div>
              <div className="time-item"><span className="val">30</span><span className="lbl">Sec</span></div>
            </div>
            <button className="primary-btn" onClick={() => navigate('/collection')}>Claim Offer <ArrowRight size={18} /></button>
          </div>
          <div className="offer-img hide-mobile flex-1">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1000" alt="Offer" />
          </div>
        </div>
      </section>

      {/* 8. Values/Stats (New) */}
      <section className="stats py-large">
        <div className="container grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
          <div className="stat-item text-center">
            <Globe size={40} color="var(--accent)" className="mb-4" />
            <h3>50+</h3>
            <p>Cities Worldwide</p>
          </div>
          <div className="stat-item text-center">
            <Clock size={40} color="var(--accent)" className="mb-4" />
            <h3>24/7</h3>
            <p>Personal Concierge</p>
          </div>
          <div className="stat-item text-center">
            <Award size={40} color="var(--accent)" className="mb-4" />
            <h3>15</h3>
            <p>Design Awards</p>
          </div>
          <div className="stat-item text-center">
            <Gem size={40} color="var(--accent)" className="mb-4" />
            <h3>100%</h3>
            <p>Product Authenticity</p>
          </div>
        </div>
      </section>

      {/* 9. Testimonials (New) */}
      <section className="testimonials container py-large">
        <div className="section-header text-center mb-16">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What the Elite Say</h2>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { name: "Julian Rossi", role: "Creative Director", text: "LuxeMart has defined a new standard for online luxury. The quality of my timepiece is unmatched." },
            { name: "Elena Gilbert", role: "Fashion Blogger", text: "The service is as premium as the products. Seamless delivery and exquisite packaging." },
            { name: "Marcus Thorne", role: "Tech Entrepreneur", text: "Finally, a place where tech meets high-end design. The smart ring exceeded my expectations." }
          ].map((t, idx) => (
            <div key={idx} className="testimonial-card glass p-8">
              <Quote className="opacity-20 mb-4" size={40} color="var(--accent)" />
              <p className="mb-6 italic">{t.text}</p>
              <div className="flex items-center gap-4">
                <div className="user-avatar"></div>
                <div>
                  <h5 className="font-bold">{t.name}</h5>
                  <span className="text-xs opacity-60">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Instagram Feed (New) */}
      <section className="social-feed py-large">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <h2 className="section-title">Follow @LuxeMart</h2>
            <button className="secondary-btn" style={{ borderColor: 'var(--accent)', color: 'var(--text-main)' }}>
              <Instagram size={18} /> Join the Community
            </button>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="social-card">
                <img src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&q=80&w=400`} alt="Social" />
                <div className="overlay"><Heart size={24} color="white" /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Newsletter Section */}
      <section className="newsletter py-large">
        <div className="container">
          <div className="newsletter-card glass">
            <div className="newsletter-content">
              <h2>Join the Elite</h2>
              <p>Subscribe to receive exclusive access to private sales and new collections.</p>
              <form className="flex gap-2" onSubmit={handleSubscribe}>
                <input type="email" placeholder="Enter your email address" required />
                <button type="submit" className="primary-btn">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .py-small { padding: 4rem 0; }
        .py-large { padding: 8rem 0; }
        .hero {
          height: 90vh;
          background-image: url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000');
          background-size: cover;
          background-position: center;
          position: relative;
          color: white;
        }
        .hero-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%);
          z-index: 1;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }
        .hero h1 {
          font-size: 4.5rem;
          line-height: 1.1;
          margin: 1.5rem 0;
        }
        .hero p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2.5rem;
        }
        .badge {
          background: var(--accent);
          color: white;
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .primary-btn {
          background: var(--accent);
          color: white;
          padding: 16px 32px;
          border-radius: 30px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          border: none;
        }
        .primary-btn:hover {
          background: var(--accent-light);
          transform: translateY(-2px);
        }
        .secondary-btn {
          background: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid white;
          padding: 16px 32px;
          border-radius: 30px;
          font-weight: 700;
          backdrop-filter: blur(5px);
          cursor: pointer;
        }
        .secondary-btn:hover {
          background: white;
          color: black;
        }
        .partner-logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.5rem;
          letter-spacing: 4px;
        }
        .feature-item {
          text-align: center;
          padding: 2rem;
        }
        .feature-item h4 {
          margin: 1.5rem 0 1rem;
          font-size: 1.3rem;
        }
        .feature-item p {
          opacity: 0.7;
        }
        .section-subtitle {
          color: var(--accent);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 0.5rem;
        }
        .section-title {
          font-size: 3.5rem;
          margin-top: 0.5rem;
        }
        .view-all {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 5px;
          padding-bottom: 5px;
          border-bottom: 2px solid var(--accent);
          cursor: pointer;
          background: none;
          color: inherit;
        }
        .category-grid {
          grid-template-columns: 1.5fr 1fr;
          grid-template-rows: 1fr 1fr;
          gap: 2rem;
        }
        .category-card {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          height: 300px;
          cursor: pointer;
        }
        .category-card.large {
          grid-row: span 2;
          height: 620px;
        }
        .category-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s ease;
        }
        .category-card:hover img { transform: scale(1.1); }
        .cat-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 2.5rem;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          color: white;
        }
        .cat-info h3 { font-size: 1.8rem; margin-bottom: 0.5rem; }
        .cat-info p { opacity: 0.8; margin-bottom: 1.5rem; }
        .text-btn { 
          color: var(--accent); 
          font-weight: 700; 
          display: flex; 
          align-items: center; 
          gap: 8px; 
          cursor: pointer;
          background: none;
          border: none;
        }
        .craft-image-container { position: relative; }
        .craft-image-container img { border-radius: 30px; width: 100%; }
        .experience-badge {
          position: absolute;
          bottom: -40px;
          right: -40px;
          padding: 2.5rem;
          border-radius: 20px;
          text-align: center;
        }
        .experience-badge .number { font-size: 3.5rem; font-weight: 800; color: var(--accent); display: block; line-height: 1; }
        .experience-badge .text { font-weight: 600; font-size: 1rem; }
        .product-grid {
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2.5rem;
          margin-top: 4rem;
        }
        .offer-card {
          border-radius: 40px;
          min-height: 500px;
        }
        .offer-img img { width: 100%; height: 100%; object-fit: cover; border-radius: 0 40px 40px 0; }
        .time-item { text-align: center; }
        .time-item .val { display: block; font-size: 2.5rem; font-weight: 800; border-bottom: 2px solid var(--accent); }
        .time-item .lbl { font-size: 0.8rem; text-transform: uppercase; opacity: 0.6; }
        .stat-item h3 { font-size: 3rem; margin-bottom: 0.5rem; }
        .stat-item p { font-weight: 600; opacity: 0.6; }
        .testimonial-card { border-radius: 24px; }
        .user-avatar { width: 50px; height: 50px; border-radius: 50%; background: var(--accent); }
        .social-card { height: 250px; border-radius: 12px; overflow: hidden; position: relative; }
        .social-card img { width: 100%; height: 100%; object-fit: cover; }
        .social-card .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: 0.3s;
        }
        .social-card:hover .overlay { opacity: 1; }
        .newsletter { background: var(--primary); }
        .newsletter-card { padding: 5rem; border-radius: 40px; text-align: center; color: white; background: rgba(255,255,255,0.05) !important; }
        .newsletter-content h2 { font-size: 3.5rem; margin-bottom: 1rem; }
        .newsletter-content p { font-size: 1.2rem; opacity: 0.8; margin-bottom: 3rem; max-width: 600px; margin-inline: auto; }
        .newsletter form { max-width: 500px; margin: 0 auto; }
        .newsletter input { flex: 1; padding: 16px 24px; border-radius: 30px; border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1); color: white; outline: none; }
        @media (max-width: 1024px) {
          .craftsmanship .grid { grid-template-columns: 1fr; gap: 4rem; }
          .hero h1 { font-size: 3.5rem; }
          .category-grid { grid-template-columns: 1fr; }
          .category-card.large { height: 400px; }
        }
        @media (max-width: 768px) {
          .hero h1 { font-size: 2.8rem; }
          .section-title { font-size: 2.2rem; }
          .offer-card { flex-direction: column; }
          .hide-mobile { display: none; }
          .experience-badge { right: 20px; bottom: 20px; padding: 1rem; }
        }
      `}</style>
    </div>
  );
};

export default Home;
