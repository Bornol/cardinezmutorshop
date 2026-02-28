import React from 'react';

const Navbar = () => {
    return (
        <nav style={styles.navContainer}>
            {/* Logo Section base sa JF Brand style */}
            <div style={styles.logo}>
                <span style={{ color: '#000' }}>MJ</span>
                <span style={{ color: '#ff4d4d' }}>MOTORSHOP.</span>
            </div>

            {/* Center Links */}
            <div style={styles.navLinks}>
                <a href="/" style={styles.link}>HOME</a>
                <a href="/shop" style={styles.link}>SHOP</a>
                <a href="/collections" style={styles.link}>COLLECTIONS</a>
                <a href="/contact" style={styles.link}>CONTACT</a>
            </div>

            {/* Action Icons sa kanan */}
            <div style={styles.iconsGroup}>
                <button style={styles.iconBtn} aria-label="Search">🔍</button>
                <button style={styles.iconBtn} aria-label="Profile">👤</button>
                <button style={styles.iconBtn} aria-label="Cart">🛒</button>
            </div>
        </nav>
    );
};

const styles = {
    navContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 5%',
        backgroundColor: '#ffffff',
        width: '100%',
        boxSizing: 'border-box'
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '900',
        letterSpacing: '-1px',
        cursor: 'pointer'
    },
    navLinks: {
        display: 'flex',
        gap: '30px',
        alignItems: 'center'
    },
    link: {
        textDecoration: 'none',
        color: '#000',
        fontSize: '0.85rem',
        fontWeight: '700',
        letterSpacing: '1px',
        transition: 'color 0.3s ease'
    },
    iconsGroup: {
        display: 'flex',
        gap: '15px',
        alignItems: 'center'
    },
    iconBtn: {
        background: 'none',
        border: 'none',
        fontSize: '1.2rem',
        cursor: 'pointer',
        padding: '5px',
        transition: 'transform 0.2s ease'
    }
};

export default Navbar;