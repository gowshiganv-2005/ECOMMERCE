import React from 'react';
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '4rem 0 2rem 0',
            marginTop: '6rem'
        }}>
            <div className="container">
                <div className="grid" style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'Outfit' }}>LUXE<span style={{ color: 'var(--accent)' }}>MART</span></h3>
                        <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>
                            Defining the future of luxury shopping. Curated collections for the modern aesthetic.
                        </p>
                        <div className="flex gap-4">
                            <Instagram className="hover-accent" />
                            <Twitter className="hover-accent" />
                            <Facebook className="hover-accent" />
                        </div>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Collection</h4>
                        <ul className="footer-links">
                            <li><a href="#">Watches</a></li>
                            <li><a href="#">Fashion</a></li>
                            <li><a href="#">Accessories</a></li>
                            <li><a href="#">Tech Essentials</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Support</h4>
                        <ul className="footer-links">
                            <li><a href="#">Shipping Policy</a></li>
                            <li><a href="#">Returns & Exchanges</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem' }}>Contact</h4>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <Mail size={18} color="var(--accent)" />
                                <span style={{ opacity: 0.7 }}>concierge@luxemart.com</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={18} color="var(--accent)" />
                                <span style={{ opacity: 0.7 }}>+1 (888) LUXE-001</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={18} color="var(--accent)" />
                                <span style={{ opacity: 0.7 }}>5th Avenue, New York, NY</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    opacity: 0.5,
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} LuxeMart Premium E-Commerce. All rights reserved.
                </div>
            </div>
            <style>{`
        .footer-links li {
          margin-bottom: 0.8rem;
        }
        .footer-links a {
          opacity: 0.7;
          font-weight: 400;
        }
        .footer-links a:hover {
          opacity: 1;
          color: var(--accent);
          padding-left: 5px;
        }
        .hover-accent:hover {
          color: var(--accent);
          cursor: pointer;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
