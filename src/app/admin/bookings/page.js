'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch('/api/bookings');
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const data = await res.json();
      if (data.success) setBookings(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await fetch('/api/admin/bookings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      fetchBookings();
    } catch (err) {
      alert('Failed to update');
    }
  };

  if (loading) return <div style={{ color: 'white', padding: '50px' }}>Loading bookings...</div>;

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--cream)', marginBottom: '30px' }}>Table Bookings</h1>
      
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--gray-900)', border: '2px solid var(--black)' }}>
          <thead>
            <tr style={{ background: 'var(--black)', color: 'var(--red-500)', textAlign: 'left' }}>
              <th style={{ padding: '16px' }}>Date & Time</th>
              <th style={{ padding: '16px' }}>Customer</th>
              <th style={{ padding: '16px' }}>Guests</th>
              <th style={{ padding: '16px' }}>Requests</th>
              <th style={{ padding: '16px' }}>Status</th>
              <th style={{ padding: '16px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} style={{ borderBottom: '1px solid var(--gray-800)' }}>
                <td style={{ padding: '16px', color: 'var(--cream)' }}>
                  <strong>{b.date}</strong><br/>
                  <span style={{ color: 'var(--gray-400)' }}>{b.time}</span>
                </td>
                <td style={{ padding: '16px', color: 'var(--cream)' }}>
                  {b.name}<br/>
                  <span style={{ color: 'var(--gray-400)' }}>{b.phone}</span>
                </td>
                <td style={{ padding: '16px', color: 'var(--cream)' }}>{b.guests}</td>
                <td style={{ padding: '16px', color: 'var(--gray-400)', maxWidth: '200px' }}>{b.specialRequests || '-'}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    background: b.status === 'Pending' ? '#b45309' : b.status === 'Confirmed' ? '#15803d' : '#991b1b',
                    color: 'white',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}>
                    {b.status}
                  </span>
                </td>
                <td style={{ padding: '16px' }}>
                  <select 
                    value={b.status} 
                    onChange={(e) => updateStatus(b._id, e.target.value)}
                    style={{ padding: '8px', background: 'var(--black)', color: 'white', border: '1px solid var(--gray-700)' }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: 'var(--gray-500)' }}>No bookings found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
