import React from 'react';
// Local Components (Nasa loob ng parehong folder)
import NavbarSection from './Components/navbar_section';
import Hero from './Components/hero';
import CardList from './Components/cardlist';
import DealOfTheWeek from './Components/deal_of_the_week';

// UI Components (Kailangan lumabas sa folder structure)
import Footer from '../../../Components/ui/footer'; 

export default function HomePage() {
    return (
        <div style={{ backgroundColor: '#fff', fontFamily: '"Inter", sans-serif' }}>
            {/* 1. Sticky Navbar Section */}
            <NavbarSection />
            
            <main>
                {/* 2. Hero Section - Summer/MotorShop Theme */}
                <Hero />
                
                {/* 3. Trendy Products / Top Selling Parts Section */}
                <section style={{ padding: '100px 5%', background: '#fafafa' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#111' }}>
                            TOP SELLING PARTS
                        </h2>
                        <div style={styles.underline}></div>
                    </div>
                    
                    {/* Ito ang 8 images mo na naka-4 per row */}
                    <CardList /> 
                </section>

                {/* 4. Deal of the Week Section with Features */}
                <DealOfTheWeek />
            </main>

            {/* 5. Footer Section */}
            <Footer />
        </div>
    );
}

const styles = {
    underline: {
        width: '80px',
        height: '4px',
        background: '#ff4d4d', // JF Red Brand Color
        margin: '20px auto 0'
    }
};