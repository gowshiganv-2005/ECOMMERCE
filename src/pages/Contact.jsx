import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Linkedin } from 'lucide-react';

const Contact = ({ showNotification }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            showNotification("Inquiry sent successfully! Our concierge will contact you soon.");
            e.target.reset();
        }, 1500);
    };

    return (
        <div className="contact-page">
            <section className="contact-hero py-large bg-dark text-white text-center">
                <div className="container">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="section-subtitle"
                        style={{ color: 'var(--accent)' }}
                    >
                        Concierge Service
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="section-title"
                    >
                        How Can We Assist?
                    </motion.h1>
                    <p className="opacity-60 max-width-600 mx-auto mt-4">Whether you have a question about our boutique collections or require bespoke advice, our team is here to help.</p>
                </div>
            </section>

            <section className="contact-main container py-large">
                <div className="grid" style={{ gridTemplateColumns: '1fr 1.5fr', gap: '6rem' }}>
                    <div className="contact-info">
                        <h2 className="mb-8">Boutique Locations</h2>
                        <div className="flex flex-col gap-12">
                            <div className="info-block">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="icon-wrap p-4 glass rounded-full"><MapPin color="var(--accent)" /></div>
                                    <h4 className="font-bold">New York Flagship</h4>
                                </div>
                                <p className="opacity-60">725 Fifth Avenue<br />New York, NY 10022<br />United States</p>
                                <p className="mt-4 font-bold">+1 (212) LUXE-888</p>
                            </div>

                            <div className="info-block">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="icon-wrap p-4 glass rounded-full"><MapPin color="var(--accent)" /></div>
                                    <h4 className="font-bold">London Atelier</h4>
                                </div>
                                <p className="opacity-60">15 Bond Street<br />Mayfair, London W1X<br />United Kingdom</p>
                                <p className="mt-4 font-bold">+44 (020) 7890-001</p>
                            </div>

                            <div className="social-connect mt-8">
                                <h4 className="mb-4">Follow our journey</h4>
                                <div className="flex gap-4">
                                    <button className="icon-btn-outline"><Instagram /></button>
                                    <button className="icon-btn-outline"><Twitter /></button>
                                    <button className="icon-btn-outline"><Linkedin /></button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container glass p-12 rounded-3xl">
                        <h2 className="mb-8">Send a Message</h2>
                        <form className="grid gap-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" placeholder="Johnathan Doe" required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="john@example.com" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <select className="form-select" required>
                                    <option>Order Inquiry</option>
                                    <option>Bespoke Request</option>
                                    <option>Career Opportunities</option>
                                    <option>General Support</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="6" placeholder="Tell us how we can help..." required></textarea>
                            </div>
                            <button className="primary-btn w-fit" disabled={isSubmitting}>
                                {isSubmitting ? "Sending..." : "Send Inquiry"} <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <style>{`
        .bg-dark { background: var(--primary); color: white; }
        .mx-auto { margin-inline: auto; }
        .max-width-600 { max-width: 600px; }
        .w-fit { width: fit-content; }
        
        .contact-hero { border-radius: 0 0 60px 60px; }
        
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem; opacity: 0.7; }
        .form-group input, .form-group textarea, .form-select {
          width: 100%;
          padding: 16px 20px;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
          background: rgba(0,0,0,0.03);
          color: var(--text-main);
          font-family: inherit;
          outline: none;
        }
        .form-group input:focus, .form-group textarea:focus { border-color: var(--accent); background: white; }
        
        .icon-btn-outline {
          padding: 12px;
          border-radius: 50%;
          border: 1px solid var(--glass-border);
          transition: 0.3s;
          color: var(--text-main);
          background: none;
          cursor: pointer;
        }
        .icon-btn-outline:hover { background: var(--primary); color: white; border-color: var(--primary); }

        @media (max-width: 1024px) {
          .contact-main .grid { grid-template-columns: 1fr; gap: 4rem; }
        }
      `}</style>
        </div>
    );
};

export default Contact;
