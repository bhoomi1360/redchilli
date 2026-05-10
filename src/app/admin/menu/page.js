'use client';

import { useEffect, useState } from 'react';

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: 'starters', image: '/images/paneer-tikka.png', featured: false });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchMenu();
  }, []);

  async function fetchMenu() {
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch menu');
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`/api/menu/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setItems(items.filter(item => item._id !== id));
      }
    } catch (err) {
      alert('Failed to delete item');
    }
  };

  const handleEdit = (item) => {
    setFormData({ ...item });
    setEditingId(item._id);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setFormData({ name: '', description: '', price: '', category: 'starters', image: '/images/paneer-tikka.png', featured: false });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/menu/${editingId}` : '/api/menu';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        fetchMenu();
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Failed to save item');
    }
  };

  if (loading) return <div style={{ color: 'white' }}>Loading menu...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: 'white', fontFamily: 'var(--font-heading)' }}>Menu Management</h1>
        <button onClick={handleAddNew} style={{ padding: '10px 20px', background: 'var(--red-600)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          + Add New Item
        </button>
      </div>

      <div style={{ background: 'var(--gray-900)', borderRadius: '12px', border: '1px solid var(--gray-800)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: 'var(--gray-300)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--gray-800)', background: 'var(--black)' }}>
              <th style={{ padding: '16px' }}>Image</th>
              <th style={{ padding: '16px' }}>Name</th>
              <th style={{ padding: '16px' }}>Category</th>
              <th style={{ padding: '16px' }}>Price</th>
              <th style={{ padding: '16px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item._id || item.id || index} style={{ borderBottom: '1px solid var(--gray-800)' }}>
                <td style={{ padding: '16px' }}>
                  <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ fontWeight: 'bold', color: 'white' }}>{item.name} {item.featured && '⭐'}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.description}</div>
                </td>
                <td style={{ padding: '16px', textTransform: 'capitalize' }}>{item.category.replace('-', ' ')}</td>
                <td style={{ padding: '16px', color: 'var(--red-500)', fontWeight: 'bold' }}>₹{item.price}</td>
                <td style={{ padding: '16px' }}>
                  <button onClick={() => handleEdit(item)} style={{ padding: '6px 12px', background: 'transparent', color: '#60a5fa', border: '1px solid #60a5fa', borderRadius: '4px', marginRight: '8px', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(item._id)} style={{ padding: '6px 12px', background: 'transparent', color: '#f87171', border: '1px solid #f87171', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'var(--gray-900)', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '500px', border: '1px solid var(--gray-800)' }}>
            <h2 style={{ color: 'white', marginBottom: '24px' }}>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--black)', border: '1px solid var(--gray-700)', color: 'white', borderRadius: '6px' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--black)', border: '1px solid var(--gray-700)', color: 'white', borderRadius: '6px' }} />
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Price (₹)</label>
                  <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--black)', border: '1px solid var(--gray-700)', color: 'white', borderRadius: '6px' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--black)', border: '1px solid var(--gray-700)', color: 'white', borderRadius: '6px' }}>
                    <option value="starters">Starters</option>
                    <option value="main-course">Main Course</option>
                    <option value="chinese">Chinese</option>
                    <option value="beverages">Beverages</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Image URL / Path</label>
                <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--black)', border: '1px solid var(--gray-700)', color: 'white', borderRadius: '6px' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input type="checkbox" id="featured" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} />
                <label htmlFor="featured" style={{ color: 'white' }}>Featured Item</label>
              </div>
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '12px', background: 'transparent', border: '1px solid var(--gray-600)', color: 'white', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '12px', background: 'var(--red-600)', border: 'none', color: 'white', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Save Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
