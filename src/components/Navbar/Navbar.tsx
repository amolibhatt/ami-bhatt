'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

const Navbar = () => {
    const { toggleCart, cart } = useCart();
    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className={styles.navbar}>
            <div className={styles.topBar}>
                Free Shipping on Orders Over ₹5000 | Worldwide Shipping Available
            </div>
            <nav className={styles.mainNav}>
                <div className={styles.logo}>
                    <Link href="/">Ami Bhatt</Link>
                </div>
                <ul className={styles.navLinks}>
                    <li><Link href="/category/sarees" className={styles.navLink}>Sarees</Link></li>
                    <li><Link href="/category/suits" className={styles.navLink}>Suits</Link></li>
                    <li><Link href="/category/lehengas" className={styles.navLink}>Lehengas</Link></li>
                    <li><Link href="/category/anarkalis" className={styles.navLink}>Anarkalis</Link></li>
                    <li><Link href="/category/fabrics" className={styles.navLink}>Fabrics</Link></li>
                </ul>
                <div className={styles.actions}>
                    <button className={styles.actionBtn} aria-label="Search">🔍</button>
                    <button className={styles.actionBtn} aria-label="Account">👤</button>
                    <button className={styles.actionBtn} aria-label="Cart" onClick={toggleCart}>
                        🛒 {cartItemCount > 0 && <span style={{ fontSize: '0.8rem', verticalAlign: 'top' }}>({cartItemCount})</span>}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
