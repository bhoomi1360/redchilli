'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import styles from './MenuCard.module.css';

export default function MenuCard({ item }) {
  const { addToCart } = useCart();
  const { user, refreshUser } = useAuth();
  const [added, setAdded] = useState(false);
  const [isFav, setIsFav] = useState(false);

  // Initialize favorite status
  useEffect(() => {
    if (user && user.favorites) {
      setIsFav(user.favorites.includes(item._id || item.id));
    } else {
      setIsFav(false);
    }
  }, [user, item]);

  const handleAdd = () => {
    addToCart({ ...item, id: item._id || item.id });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const toggleFavorite = async () => {
    if (!user) {
      alert("Please login to save favorites!");
      return;
    }
    
    // Optimistic UI update
    setIsFav(!isFav);
    
    try {
      await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: item._id || item.id })
      });
      refreshUser();
    } catch (e) {
      console.error(e);
      // Revert on error
      setIsFav(!isFav);
    }
  };

  // Add random subtle rotation for that human, organic feel
  const rotationClass = item.id % 2 === 0 ? 'rotate-1' : 'rotate-2';

  return (
    <div className={`brutal-card ${styles.card} ${rotationClass}`} id={`menu-card-${item.id}`}>
      <div className={styles.imageWrapper}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className={styles.image}
        />
        <div className={styles.imageOverlay} />
        <span className={styles.priceBadge} style={{ border: '2px solid var(--black)' }}>₹{item.price}</span>
        
        <button 
          onClick={toggleFavorite}
          style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--black)', border: '2px solid var(--gray-700)', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div className={styles.content}>
        <h3 className={styles.name} style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>{item.name}</h3>
        <p className={styles.description}>{item.description}</p>
      </div>
      <div className={styles.cardFooter}>
        <span className={styles.price} style={{ color: 'var(--red-500)', fontWeight: 900 }}>
          <span className={styles.priceSymbol}>₹</span>{item.price}
        </span>
        <button
          className={`brutal-btn ${styles.addButton}`}
          style={{ width: 'auto', padding: '8px 16px', fontSize: '0.9rem' }}
          onClick={handleAdd}
          id={`add-to-cart-${item.id}`}
        >
          {added ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
