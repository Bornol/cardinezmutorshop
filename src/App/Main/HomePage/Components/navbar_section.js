import React from 'react';
// Import ang Navbar UI mula sa tamang path base sa structure mo
import NavbarUI from '../../../../Components/ui/navbar'; 

const NavbarSection = () => {
    return (
        <header style={styles.headerWrapper}>
            <NavbarUI />
        </header>
    );
};

const styles = {
    headerWrapper: {
        // Ginagawang sticky ang header sa taas
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        
        // Glassmorphism effect base sa design mo
        background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(10px)', 
        WebkitBackdropFilter: 'blur(10px)', // Support para sa ibang browsers
        
        // Manipis na border sa ilalim para sa division
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
        width: '100%'
    }
};

export default NavbarSection;