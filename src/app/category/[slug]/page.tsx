import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, categoriesMap } from '@/data/mockData';
import styles from './page.module.css';

// Correctly typing params as a Promise for Next.js 15+ (if strictly enforced) or treating as object for 14
// In Next.js 15, params is async. But let's stick to standard App Router pattern.
// However, the safe bet for modern Next.js is awaiting params if using server component features that require it,
// or just accepting props.
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const categoryName = categoriesMap[slug] || slug;

    const categoryProducts = slug === 'all'
        ? products
        : products.filter(p => p.category === slug);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>{categoryName}</h1>
                <div className={styles.breadcrumb}>
                    <Link href="/">Home</Link> / {categoryName}
                </div>
            </header>

            {categoryProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem' }}>
                    <h3>No products found in this category.</h3>
                    <p>We are constantly updating our collection. Please check back soon.</p>
                </div>
            ) : (
                <div className={styles.grid}>
                    {categoryProducts.map((product) => (
                        <Link href={`/product/${product.id}`} key={product.id} className={styles.productCard}>
                            <div className={styles.imageContainer}>
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className={styles.productImage}
                                />
                            </div>
                            <div className={styles.details}>
                                <h3 className={styles.productName} title={product.name}>{product.name}</h3>
                                <p className={styles.productPrice}>₹{product.price.toLocaleString()}</p>
                                <button className={styles.addToCartBtn}>View Details</button>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
