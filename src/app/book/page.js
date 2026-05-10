'use client';

import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle/SectionTitle';

export default function BookTablePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    zone: 'Main Hall',
    specialRequests: '',
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      
      if (data.success) {
        setStatus('success');
        setMessage('Your table request has been submitted! We will contact you shortly to confirm.');
        setFormData({ name: '', phone: '', date: '', time: '', guests: 2, specialRequests: '' });
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to book table.');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div style={{ paddingTop: '120px', minHeight: '100vh', background: 'var(--gray-950)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <SectionTitle 
          title="Reserve a Table" 
          subtitle="Dine With Us" 
          description="Book your spot at Red Chilli and get ready for an unforgettable culinary experience."
        />

        <div className="brutal-card" style={{ padding: '40px', marginTop: '40px' }}>
          {status === 'success' ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎉</div>
              <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--cream)', marginBottom: '16px' }}>Request Received!</h2>
              <p style={{ color: 'var(--gray-300)', fontSize: '1.1rem' }}>{message}</p>
              <button onClick={() => setStatus('idle')} className="brutal-btn" style={{ marginTop: '30px', padding: '12px 30px' }}>
                Book Another Table
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Name *</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Phone *</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Date *</label>
                  <input
                    required
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Time *</label>
                  <input
                    required
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Guests *</label>
                  <input
                    required
                    type="number"
                    name="guests"
                    min="1"
                    max="20"
                    value={formData.guests}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '12px', color: 'var(--gray-300)', fontWeight: 600 }}>Choose Your Zone</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '10px' }}>
                  {['Main Hall', 'Window Side', 'VIP Cabin', 'Rooftop'].map(zone => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setFormData({ ...formData, zone })}
                      style={{
                        padding: '15px',
                        background: formData.zone === zone ? 'var(--red-600)' : 'var(--black)',
                        border: '2px solid',
                        borderColor: formData.zone === zone ? 'var(--red-600)' : 'var(--gray-700)',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <span style={{ fontSize: '1.5rem' }}>
                        {zone === 'Main Hall' && '🏛️'}
                        {zone === 'Window Side' && '🖼️'}
                        {zone === 'VIP Cabin' && '💎'}
                        {zone === 'Rooftop' && '🌟'}
                      </span>
                      <span style={{ fontSize: '0.8rem' }}>{zone}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--gray-300)', fontWeight: 600 }}>Special Requests</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Anniversary, Window seat, etc."
                  style={{ width: '100%', padding: '14px', background: 'var(--black)', border: '2px solid var(--gray-700)', color: 'var(--white)', borderRadius: '0', resize: 'vertical' }}
                />
              </div>

              {status === 'error' && <p style={{ color: 'var(--red-500)', fontWeight: 'bold' }}>{message}</p>}

              <button 
                type="submit" 
                className="brutal-btn"
                disabled={status === 'loading'}
                style={{ padding: '16px', fontSize: '1.2rem', marginTop: '10px' }}
              >
                {status === 'loading' ? 'Requesting...' : 'Request Table'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
