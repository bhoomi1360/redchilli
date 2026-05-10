'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ code: '', discountType: 'percent', discountValue: '', minOrderValue: 0 });
  const router = useRouter();

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const res = await fetch('/api/admin/coupons');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.success) setCoupons(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setForm({ code: '', discountType: 'percent', discountValue: '', minOrderValue: 0 });
      fetchCoupons();
    } catch (err) {
      alert('Failed to create coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try {
      await fetch(`/api/admin/coupons?id=${id}`, { method: 'DELETE' });
      fetchCoupons();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  if (loading) return <div style={{ color: 'white', padding: '50px' }}>Loading...</div>;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--cream)', marginBottom: '30px' }}>Manage Coupons</h1>
      
      <div className="brutal-card" style={{ padding: '24px', marginBottom: '40px' }}>
        <h3 style={{ color: 'var(--red-500)', marginBottom: '20px' }}>Create New Coupon</h3>
        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Code</label>
            <input required type="text" value={form.code} onChange={e=>setForm({...form, code: e.target.value.toUpperCase()})} style={{ padding: '10px', background: 'var(--black)', color: 'white', border: '1px solid var(--gray-700)' }} placeholder="e.g. SAVE20" />
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Type</label>
            <select value={form.discountType} onChange={e=>setForm({...form, discountType: e.target.value})} style={{ padding: '10px', background: 'var(--black)', color: 'white', border: '1px solid var(--gray-700)' }}>
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed Amount (₹)</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Value</label>
            <input required type="number" min="1" value={form.discountValue} onChange={e=>setForm({...form, discountValue: e.target.value})} style={{ padding: '10px', background: 'var(--black)', color: 'white', border: '1px solid var(--gray-700)', width: '100px' }} />
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px' }}>Min Order</label>
            <input type="number" min="0" value={form.minOrderValue} onChange={e=>setForm({...form, minOrderValue: e.target.value})} style={{ padding: '10px', background: 'var(--black)', color: 'white', border: '1px solid var(--gray-700)', width: '100px' }} />
          </div>
          <button type="submit" className="brutal-btn" style={{ padding: '10px 20px', height: '42px' }}>Create</button>
        </form>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--gray-900)', border: '2px solid var(--black)' }}>
          <thead>
            <tr style={{ background: 'var(--black)', color: 'var(--red-500)', textAlign: 'left' }}>
              <th style={{ padding: '16px' }}>Code</th>
              <th style={{ padding: '16px' }}>Discount</th>
              <th style={{ padding: '16px' }}>Min Order</th>
              <th style={{ padding: '16px' }}>Status</th>
              <th style={{ padding: '16px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c._id || c.code} style={{ borderBottom: '1px solid var(--gray-800)' }}>
                <td style={{ padding: '16px', color: 'var(--gold)', fontWeight: 'bold' }}>{c.code}</td>
                <td style={{ padding: '16px', color: 'var(--cream)' }}>
                  {c.discountType === 'percent' ? `${c.discountValue}%` : `₹${c.discountValue}`}
                </td>
                <td style={{ padding: '16px', color: 'var(--cream)' }}>₹{c.minOrderValue}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ color: c.isActive ? '#15803d' : '#991b1b' }}>{c.isActive ? 'Active' : 'Inactive'}</span>
                </td>
                <td style={{ padding: '16px' }}>
                  <button onClick={() => handleDelete(c._id)} style={{ padding: '6px 12px', background: 'var(--red-500)', color: 'white', border: 'none', cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
            {coupons.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '30px', textAlign: 'center', color: 'var(--gray-500)' }}>No coupons found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
