'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders(orders.map(o => o._id === id ? data.data : o));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#facc15';
      case 'Preparing': return '#60a5fa';
      case 'Delivered': return '#4ade80';
      case 'Cancelled': return '#f87171';
      default: return 'white';
    }
  };

  if (loading) return <div style={{ color: 'white' }}>Loading orders...</div>;

    return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: 'white', fontFamily: 'var(--font-heading)' }}>Manage Orders</h1>
        <button onClick={fetchOrders} style={{ padding: '8px 16px', background: 'var(--gray-800)', color: 'white', border: '1px solid var(--gray-700)', borderRadius: '6px', cursor: 'pointer' }}>
          ↻ Refresh
        </button>
      </div>

      <div style={{ background: 'var(--gray-900)', borderRadius: '12px', border: '1px solid var(--gray-800)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: 'var(--gray-300)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--gray-800)', background: 'var(--black)' }}>
              <th style={{ padding: '16px' }}>Order ID</th>
              <th style={{ padding: '16px' }}>Customer Info</th>
              <th style={{ padding: '16px' }}>Order Details</th>
              <th style={{ padding: '16px' }}>Billing</th>
              <th style={{ padding: '16px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan="5" style={{ padding: '24px', textAlign: 'center' }}>No orders found</td></tr>
            ) : (
              orders.map((order, index) => (
                <tr key={order._id || order.id || index} style={{ borderBottom: '1px solid var(--gray-800)' }}>
                  <td style={{ padding: '16px', fontWeight: 'bold', color: 'white' }}>
                    {order.orderId}<br/>
                    <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)', fontWeight: 'normal' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ color: 'var(--cream)', fontWeight: 'bold' }}>{order.customerName}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>📞 {order.phone}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)', maxWidth: '200px' }}>📍 {order.address}</div>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ background: 'var(--gray-800)', color: 'var(--cream)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', marginRight: '8px' }}>
                        {order.orderSource || 'Website'}
                      </span>
                      <span style={{ background: 'var(--gold)', color: 'var(--black)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        {order.orderType || 'Takeaway'}
                      </span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '0.85rem', color: 'var(--gray-300)' }}>
                      {order.items.map((item, i) => (
                        <li key={i}>{item.quantity}x {item.name}</li>
                      ))}
                    </ul>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ color: 'var(--red-500)', fontWeight: 'bold', fontSize: '1.1rem' }}>₹{order.totalAmount}</div>
                    {order.couponCode && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>
                        🎟️ {order.couponCode} (-₹{order.discountAmount})
                      </div>
                    )}
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                      💳 {order.paymentMethod || 'Cash'}
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <select 
                      value={order.status}
                      onChange={(e) => updateStatus(order._id || order.id, e.target.value)}
                      style={{ 
                        padding: '6px 12px', 
                        borderRadius: '20px', 
                        background: 'transparent',
                        color: getStatusColor(order.status),
                        border: `2px solid ${getStatusColor(order.status)}`,
                        fontWeight: 'bold',
                        outline: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="Pending" style={{ color: 'black' }}>Pending</option>
                      <option value="Preparing" style={{ color: 'black' }}>Preparing</option>
                      <option value="Delivered" style={{ color: 'black' }}>Delivered</option>
                      <option value="Cancelled" style={{ color: 'black' }}>Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
