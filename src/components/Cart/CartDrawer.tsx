'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import styles from './CartDrawer.module.css';

const CartDrawer = () => {
    const { cart, removeFromCart, isCartOpen, toggleCart, cartTotal } = useCart();

    return (
        <>
            <div
                className={`${styles.overlay} ${isCartOpen ? styles.open : ''}`}
                onClick={toggleCart}
            />
            <div className={`${styles.drawer} ${isCartOpen ? styles.open : ''}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Your Bag</h2>
                    <button className={styles.closeBtn} onClick={toggleCart}>&times;</button>
                </div>

                <div className={styles.cartItems}>
                    {cart.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>Your bag is empty.</p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className={styles.item}>
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={70}
                                    height={90}
                                    className={styles.itemImage}
                                />
                                <div className={styles.itemInfo}>
                                    <h4 className={styles.itemName}>{item.name}</h4>
                                    <p className={styles.itemPrice}>
                                        {item.quantity} x ₹{item.price.toLocaleString()}
                                    </p>
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className={styles.footer}>
                    <div className={styles.total}>
                        <span>Total</span>
                        <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                    <button className={styles.checkoutBtn} disabled={cart.length === 0}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </>
    );
};

export default CartDrawer;
