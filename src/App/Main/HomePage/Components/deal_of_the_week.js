import React from 'react';
import './deal_of_the_week.css';

const DealOfTheWeek = () => {
    return (
        <section className="deal-section">
            <div className="deal-main-container">
                <div className="deal-text-side">
                    <div className="deal-tag">
                        <span className="deal-line"></span>
                        <span className="deal-label">LIMITED TIME OFFER</span>
                    </div>
                    <h2 className="deal-main-title">Summer <br/> Ride Deals.</h2>
                    <p className="deal-subtext">
                        Upgrade your machine with high-performance parts this season. 
                        Get exclusive discounts on genuine exhausts, tires, and maintenance kits.
                    </p>
                    
                    {/* Racing Style Timer */}
                    <div className="deal-timer">
                        <div className="timer-box">02 <p>DAYS</p></div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">14 <p>HRS</p></div>
                        <div className="timer-separator">:</div>
                        <div className="timer-box">55 <p>MINS</p></div>
                    </div>

                    <button className="deal-shop-btn">GRAB THE DEAL</button>
                </div>
                
                <div className="deal-image-side">
                    <img 
                        src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=800" 
                        alt="High Performance Motorcycle" 
                        className="deal-main-img"
                    />
                    <div className="image-overlay-badge">-30% OFF</div>
                </div>
            </div>

            {/* Bottom 3 Columns Features - Inayos ang layout base sa screenshot mo */}
            <div className="deal-features-grid">
                <div className="deal-feature-item">
                    <div className="feature-icon-circle">⚙️</div>
                    <h4 className="deal-feature-title">GENUINE PARTS</h4>
                    <p className="deal-feature-desc">100% Authentic performance brands</p>
                </div>
                <div className="deal-feature-item">
                    <div className="feature-icon-circle">🛠️</div>
                    <h4 className="deal-feature-title">EXPERT SUPPORT</h4>
                    <p className="deal-feature-desc">Technical advice from real riders</p>
                </div>
                <div className="deal-feature-item">
                    <div className="feature-icon-circle">🚚</div>
                    <h4 className="deal-feature-title">FAST SHIPPING</h4>
                    <p className="deal-feature-desc">Nationwide delivery within 3-5 days</p>
                </div>
            </div>
        </section>
    );
};

export default DealOfTheWeek;