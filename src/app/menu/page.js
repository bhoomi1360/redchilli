'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import MenuCard from '@/components/MenuCard/MenuCard';
import { menuCategories } from '@/data/menuData';
import styles from './Menu.module.css';

function MenuContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search') || '';
  
  const [activeCategory, setActiveCategory] = useState('all');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dietary, setDietary] = useState('all'); // all, veg, nonveg
  const [sortBy, setSortBy] = useState('recommended'); // recommended, price-low, price-high

  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch('/api/menu');
        const json = await res.json();
        if (json.success) {
          // Add mock dietary if not present (simulate Veg/Non-veg)
          const itemsWithDietary = json.data.map(i => ({
            ...i,
            isVeg: i.name.toLowerCase().includes('chicken') || i.name.toLowerCase().includes('fish') || i.name.toLowerCase().includes('mutton') ? false : true
          }));
          setMenuItems(itemsWithDietary);
        }
      } catch (err) {
        console.error('Failed to fetch menu', err);
      } finally {
        setLoading(false);
      }
    }
    fetchMenu();
  }, []);

  // Filter Items
  let filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || (item.description && item.description.toLowerCase().includes(search.toLowerCase()));
    const matchesDietary = dietary === 'all' ? true : (dietary === 'veg' ? item.isVeg : !item.isVeg);
    
    return matchesCategory && matchesSearch && matchesDietary;
  });

  // Sort Items
  if (sortBy === 'price-low') {
    filteredItems.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  // Get category counts based on current search and dietary
  const getCategoryCount = (catId) => {
    if (catId === 'all') {
      return menuItems.filter(item => 
        (item.name.toLowerCase().includes(search.toLowerCase()) || (item.description && item.description.toLowerCase().includes(search.toLowerCase()))) &&
        (dietary === 'all' ? true : (dietary === 'veg' ? item.isVeg : !item.isVeg))
      ).length;
    }
    return menuItems.filter(item => 
      item.category === catId &&
      (item.name.toLowerCase().includes(search.toLowerCase()) || (item.description && item.description.toLowerCase().includes(search.toLowerCase()))) &&
      (dietary === 'all' ? true : (dietary === 'veg' ? item.isVeg : !item.isVeg))
    ).length;
  };

  return (
    <div className={styles.menuContainer}>
      <SectionTitle
        subtitle="Our Menu"
        title="Explore Our"
        titleHighlight="Delicious Menu"
        description="Browse through our carefully curated selection of dishes, crafted with love and the finest ingredients."
      />

      {search && (
        <h2 style={{ textAlign: 'center', color: 'var(--cream)', marginBottom: '20px' }}>
          Search results for <span style={{ color: 'var(--red-500)' }}>"{search}"</span>
        </h2>
      )}

      {/* Filters & Sort */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '15px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setDietary('all')} 
            style={{ padding: '8px 16px', borderRadius: '20px', background: dietary === 'all' ? 'var(--gold)' : 'var(--black)', color: dietary === 'all' ? 'black' : 'white', border: `2px solid ${dietary === 'all' ? 'var(--gold)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}
          >All</button>
          <button 
            onClick={() => setDietary('veg')} 
            style={{ padding: '8px 16px', borderRadius: '20px', background: dietary === 'veg' ? '#4ade80' : 'var(--black)', color: dietary === 'veg' ? 'black' : 'white', border: `2px solid ${dietary === 'veg' ? '#4ade80' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}
          >🥬 Veg</button>
          <button 
            onClick={() => setDietary('nonveg')} 
            style={{ padding: '8px 16px', borderRadius: '20px', background: dietary === 'nonveg' ? '#f87171' : 'var(--black)', color: dietary === 'nonveg' ? 'black' : 'white', border: `2px solid ${dietary === 'nonveg' ? '#f87171' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}
          >🍗 Non-Veg</button>
        </div>
        
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: '10px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'white', outline: 'none', fontWeight: 'bold', cursor: 'pointer' }}
        >
          <option value="recommended">Recommended</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Category Tabs */}
      <div className={styles.categoryTabs} id="category-tabs">
        {menuCategories.map((cat) => (
          <button
            key={cat.id}
            className={`${styles.categoryTab} ${activeCategory === cat.id ? styles.active : ''}`}
            onClick={() => setActiveCategory(cat.id)}
            id={`tab-${cat.id}`}
          >
            {cat.label} <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>({getCategoryCount(cat.id)})</span>
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className={styles.menuGrid} id="menu-grid">
        {loading ? (
          <div className={styles.emptyState}>Loading menu...</div>
        ) : filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <MenuCard key={item._id || item.id} item={item} />
          ))
        ) : (
          <div className={styles.emptyState}>No items found matching your filters.</div>
        )}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className={styles.menuPage} id="menu-page">
      <Suspense fallback={<div className={styles.menuContainer}><div className={styles.emptyState}>Loading...</div></div>}>
        <MenuContent />
      </Suspense>
    </div>
  );
}
