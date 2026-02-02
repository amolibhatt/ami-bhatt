import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/mockData';
import AddToCartButton from '@/components/Product/AddToCartButton';
import styles from './page.module.css';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className={styles.container}>
            <div className={styles.imageWrapper}>
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImage}
                    priority
                />
            </div>

            <div className={styles.detailsWrapper}>
                <div className={styles.breadcrumb}>
                    <Link href="/">Home</Link> / <Link href={`/category/${product.category}`}>{product.category}</Link> / {product.name}
                </div>

                <h1 className={styles.title}>{product.name}</h1>
                <p className={styles.price}>₹{product.price.toLocaleString()}</p>

                <div className={styles.descriptionSection}>
                    <h3 className={styles.descriptionTitle}>Description</h3>
                    <p className={styles.description}>{product.description}</p>
                </div>

                <div className={styles.actions}>
                    <AddToCartButton product={product} />
                    <button className={styles.wishlistBtn} aria-label="Add to Wishlist">♡</button>
                </div>
            </div>
        </div>
    );
}
