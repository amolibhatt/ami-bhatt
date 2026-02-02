'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/data/mockData';

export default function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();

    return (
        <button
            onClick={() => addToCart(product)}
            style={{
                flex: 1,
                backgroundColor: '#0071e3', // Apple Blue
                color: 'white',
                border: 'none',
                padding: '1rem',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: '980px', // Pill shape
                cursor: 'pointer',
                width: '100%',
                transition: 'transform 0.1s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            Add to Bag
        </button>
    );
}
