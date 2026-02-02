import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <div className={styles.column}>
                    <h3>Ami Bhatt</h3>
                    <p>Defining elegance with our exclusive collection of ethnic wear. Handpicked for the modern woman.</p>
                    <div className={styles.socials}>
                        {/* Placeholders for Social Icons */}
                        <div className={styles.socialIcon} title="Instagram">IG</div>
                        <div className={styles.socialIcon} title="Facebook">FB</div>
                        <div className={styles.socialIcon} title="Pinterest">Pin</div>
                    </div>
                </div>
                <div className={styles.column}>
                    <h3>Shop</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/category/sarees">Sarees</Link></li>
                        <li><Link href="/category/suits">Suits</Link></li>
                        <li><Link href="/category/lehengas">Lehengas</Link></li>
                        <li><Link href="/category/fabrics">Fabrics</Link></li>
                    </ul>
                </div>
                <div className={styles.column}>
                    <h3>Customer Care</h3>
                    <ul className={styles.linkList}>
                        <li><Link href="/contact">Contact Us</Link></li>
                        <li><Link href="/shipping">Shipping Policy</Link></li>
                        <li><Link href="/returns">Returns & Exchange</Link></li>
                        <li><Link href="/track">Track Order</Link></li>
                    </ul>
                </div>
            </div>
            <div className={styles.bottomBar}>
                &copy; {new Date().getFullYear()} Ami Bhatt. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
