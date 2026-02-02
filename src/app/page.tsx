import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
    const categories = [
        {
            id: 'sarees',
            name: 'Timeless Sarees',
            image: '/images/cat_saree.png',
            link: '/category/sarees',
            className: styles.largeCell, // Span 8
            overlayClass: styles.darkText
        },
        {
            id: 'suits',
            name: 'Designer Suits',
            image: '/images/cat_suit.png',
            link: '/category/suits',
            className: styles.tallCell, // Span 4, Row Span 2 (Side bar)
            overlayClass: styles.darkText
        },
        {
            id: 'lehengas',
            name: 'Royal Lehengas',
            image: '/images/cat_lehenga.png',
            link: '/category/lehengas',
            className: styles.largeCell, // Span 8 (Row 2)
            overlayClass: '' // White text default
        }
    ];

    return (
        <main className={styles.main}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <Image
                    src="/images/hero.png"
                    alt="Ami Bhatt Exclusive Collection"
                    fill
                    priority
                    className={styles.heroImage}
                />
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>Elegance Redefined.</h1>
                    <p className={styles.heroSubtitle}>The new collection is here.</p>
                    <div className={styles.linkGroup}>
                        <Link href="/category/all" className={styles.ctaButton}>
                            Shop Collection
                        </Link>
                        <Link href="/about" className={styles.secondaryLink}>
                            Learn more &gt;
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories Grid (Bento) */}
            <section className={styles.categoriesSection}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Curated <span style={{ color: '#86868b' }}>Collections.</span></h2>
                </div>

                <div className={styles.categoriesGrid}>
                    {categories.map((cat) => (
                        <Link href={cat.link} key={cat.id} className={`${styles.categoryCard} ${cat.className || ''}`}>
                            <Image
                                src={cat.image}
                                alt={cat.name}
                                fill
                                className={styles.catImage}
                            />
                            <div className={`${styles.catOverlay} ${cat.overlayClass || ''}`}>
                                <h3 className={styles.catTitle}>{cat.name}</h3>
                                <span className={styles.catLink}>Shop now &gt;</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
