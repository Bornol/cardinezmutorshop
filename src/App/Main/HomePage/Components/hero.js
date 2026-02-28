import React from 'react';

export default function Hero() {
    return (
        <section style={styles.heroContainer}>
            <div style={styles.overlay}></div>
            <div style={styles.content}>
                <div style={styles.textSide}>
                    <span style={styles.tag}>PREMIUM PERFORMANCE PARTS</span>
                    <h1 style={styles.title}>Rev Up Your <br/><span style={{color: '#ff4d4d'}}>Machine.</span></h1>
                    <p style={styles.desc}>Genuine parts and high-performance upgrades for every rider. Built for speed, tested for endurance.</p>
                    <button style={styles.btn}>BROWSE PARTS</button>
                </div>
                <div style={styles.imageSide}>
                    <div style={styles.partCard}>
                        <img src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800" alt="Motor Part" style={styles.partImg} />
                        <div style={styles.badge}>NEW ARRIVAL</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const styles = {
    heroContainer: { height: '85vh', width: '100%', position: 'relative', display: 'flex', alignItems: 'center', backgroundImage: 'url("https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=1600")', backgroundSize: 'cover', backgroundPosition: 'center' },
    overlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.9) 30%, transparent)', zIndex: 1 },
    content: { position: 'relative', zIndex: 2, display: 'flex', width: '100%', padding: '0 8%', alignItems: 'center' },
    textSide: { flex: 1.2, color: '#fff' },
    tag: { letterSpacing: '4px', fontWeight: '800', fontSize: '0.8rem', color: '#ff4d4d' },
    title: { fontSize: 'clamp(3rem, 7vw, 5rem)', fontWeight: '900', margin: '20px 0', lineHeight: '1.1' },
    desc: { fontSize: '1.1rem', maxWidth: '500px', marginBottom: '30px', color: '#ccc' },
    btn: { padding: '15px 40px', background: '#ff4d4d', color: '#fff', border: 'none', fontWeight: '900', cursor: 'pointer', borderRadius: '4px' },
    imageSide: { flex: 0.8, display: 'flex', justifyContent: 'flex-end' },
    partCard: { width: '350px', height: '450px', borderRadius: '20px', overflow: 'hidden', border: '8px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', position: 'relative' },
    partImg: { width: '100%', height: '100%', objectFit: 'cover' },
    badge: { position: 'absolute', top: '20px', right: '-10px', background: '#fff', color: '#000', padding: '8px 15px', fontWeight: '900', borderRadius: '4px', fontSize: '0.7rem' }
};