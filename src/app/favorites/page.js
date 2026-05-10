'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import MenuCard from '@/components/MenuCard/MenuCard';
import Link from 'next/link';

export default function FavoritesPage() {
  const { user, loading } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function fetchFavorites() {
      try {
        const res = await fetch('/api/menu');
        const json = await res.json();
        if (json.success) {
          setMenuItems(json.data);
        }
      } catch (err) {
        console.error('Failed to fetch menu', err);
      } finally {
        setFetching(false);
      }
    }
    fetchFavorites();
  }, []);

  if (loading || fetching) return <div style={{ color: 'white', textAlign: 'center', padding: '100px' }}>Loading...</div>;

  if (!user) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: 'white', marginBottom: '20px' }}>You need to log in!</h2>
        <p style={{ color: 'var(--gray-400)', marginBottom: '30px' }}>Sign in to save and view your favorite dishes.</p>
        <Link href="/login" className="brutal-btn" style={{ padding: '14px 30px' }}>Login</Link>
      </div>
    );
  }

  const favoriteItems = menuItems.filter(item => user.favorites.includes(item._id || item.id));

  return (
    <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <SectionTitle
        subtitle="Your Wishlist"
        title="Your"
        titleHighlight="Favorites ❤️"
      />
      
      {favoriteItems.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px', marginTop: '40px' }}>
          {favoriteItems.map(item => (
            <MenuCard key={item._id || item.id} item={item} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', marginTop: '60px', padding: '40px', background: 'var(--gray-900)', borderRadius: '12px', border: '2px dashed var(--gray-700)' }}>
          <h3 style={{ color: 'white', marginBottom: '15px' }}>No favorites yet!</h3>
          <p style={{ color: 'var(--gray-400)', marginBottom: '25px' }}>Explore the menu and click the heart icon to save your favorite dishes here.</p>
          <Link href="/menu" className="brutal-btn" style={{ padding: '12px 24px' }}>Browse Menu</Link>
        </div>
      )}
    </div>
  );
}
