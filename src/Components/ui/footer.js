import React from 'react';
import './footer.css';

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                {/* Brand Section */}
                <div className="footer-brand">
                    <h2 className="footer-logo">JF <span>MOTORSHOP.</span></h2>
                    <p>Your one-stop shop for high-performance motor parts and genuine accessories. Ride with confidence.</p>
                    <div className="social-icons">
                        <span>FB</span> <span>IG</span> <span>YT</span>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h4>QUICK LINKS</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#shop">Shop All Parts</a></li>
                        <li><a href="#deals">Weekly Deals</a></li>
                        <li><a href="#support">Support</a></li>
                    </ul>
                </div>

                {/* Contact Section */}
                <div className="footer-contact">
                    <h4>CONTACT US</h4>
                    <p>📍 123 Racing Ave, Manila, PH</p>
                    <p>📞 +63 912 345 6789</p>
                    <p>✉️ support@jfmotorshop.com</p>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2026 JF MotorShop. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;