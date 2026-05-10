'use client';

import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle/SectionTitle';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState('idle');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setStatus('loading');
    setError('');
    
    try {
      const res = await fetch(`/api/track/${orderId.trim()}`);
      const data = await res.json();
      
      if (data.success) {
        setOrder(data.data);
        setStatus('success');
      } else {
        setOrder(null);
        setError(data.error || 'Order not found. Please check your ID.');
        setStatus('error');
      }
    } catch (err) {
      setOrder(null);
      setError('Something went wrong.');
      setStatus('error');
    }
  };

  const getStepStatus = (stepName) => {
    if (!order) return 'inactive';
    const states = ['Pending', 'Preparing', 'Delivered'];
    const currentIndex = states.indexOf(order.status);
    const stepIndex = states.indexOf(stepName);
    
    if (order.status === 'Cancelled') return stepName === 'Cancelled' ? 'active' : 'inactive';
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'inactive';
  };

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--gray-950)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <SectionTitle 
          title="Track Order" 
          subtitle="Where's my food?" 
          description="Enter your order ID below to see its current status in real-time."
        />

        <div className="brutal-card" style={{ padding: '40px', marginTop: '40px' }}>
          <form onSubmit={handleTrack} style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}>
            <input
              type="text"
              placeholder="e.g. RC-20260506-1234"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              style={{ flex: 1, padding: '16px', fontSize: '1.1rem', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', outline: 'none' }}
              required
            />
            <button type="submit" className="brutal-btn" disabled={status === 'loading'} style={{ padding: '0 30px' }}>
              {status === 'loading' ? 'Searching...' : 'Track'}
            </button>
          </form>

          {status === 'error' && (
            <div style={{ padding: '20px', background: 'rgba(229, 43, 43, 0.1)', borderLeft: '4px solid var(--red-500)', color: 'var(--cream)' }}>
              {error}
            </div>
          )}

          {status === 'success' && order && (
            <div className="brutal-card" style={{ padding: '30px', background: 'var(--black)', border: '2px solid var(--gray-700)', boxShadow: '4px 4px 0px var(--gray-700)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid var(--gray-800)', paddingBottom: '20px' }}>
                <div>
                  <p style={{ color: 'var(--gray-400)', fontSize: '0.8rem', marginBottom: '4px' }}>Order ID</p>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--cream)', fontSize: '1.2rem' }}>{order.orderId}</h3>
                  <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                    <span style={{ background: 'var(--red-600)', color: 'white', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 'bold' }}>{order.orderType || 'Takeaway'}</span>
                    <span style={{ background: 'var(--gold)', color: 'black', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 'bold' }}>{order.paymentMethod || 'UPI'}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: 'var(--gray-400)', fontSize: '0.8rem', marginBottom: '4px' }}>Total Amount</p>
                  <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--red-500)', fontSize: '1.5rem' }}>₹{order.totalAmount}</h3>
                </div>
              </div>

              {/* Items List */}
              <div style={{ marginBottom: '30px', background: 'var(--gray-900)', padding: '15px', border: '1px solid var(--gray-800)' }}>
                <p style={{ color: 'var(--gray-400)', fontSize: '0.8rem', marginBottom: '10px', textTransform: 'uppercase' }}>Items Ordered</p>
                {order.items && order.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--cream)', fontSize: '0.9rem', marginBottom: '5px' }}>
                    <span>{item.quantity}x {item.name}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {order.status === 'Cancelled' ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--red-500)', fontWeight: 'bold', fontSize: '1.5rem' }}>
                  This order has been cancelled.
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginTop: '40px' }}>
                  {/* Progress Line */}
                  <div style={{ position: 'absolute', top: '15px', left: '10%', right: '10%', height: '4px', background: 'var(--gray-800)', zIndex: 0 }} />
                  
                  {['Pending', 'Preparing', 'Delivered'].map((step, index) => {
                    const st = getStepStatus(step);
                    let color = 'var(--gray-700)';
                    let bg = 'var(--black)';
                    if (st === 'completed') { color = 'var(--red-500)'; bg = 'var(--red-500)'; }
                    else if (st === 'active') { color = 'var(--gold)'; bg = 'var(--gold)'; }
                    
                    return (
                      <div key={step} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1, width: '33%' }}>
                        <div style={{ 
                          width: '34px', height: '34px', borderRadius: '50%', background: bg, 
                          border: `3px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: st === 'active' ? '0 0 15px var(--gold)' : 'none',
                          transition: 'all 0.3s ease'
                        }}>
                          {st === 'completed' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--black)" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                        </div>
                        <p style={{ marginTop: '12px', fontWeight: st === 'active' ? 'bold' : 'normal', color: st !== 'inactive' ? 'var(--cream)' : 'var(--gray-500)' }}>
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
