'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({ phone: '', name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState('phone'); // phone -> otp -> details (if new) -> complete
  const [otp, setOtp] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && user) {
      router.push('/menu');
    }
  }, [user, authLoading, router]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!formData.phone || formData.phone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formData.phone })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMessage(data.message);
        setStep('otp');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to send OTP. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: formData.phone, code: otp })
      });
      const data = await res.json();
      
      if (data.success) {
        if (data.isNewUser) {
          setStep('details');
        } else {
          // If existing user, just log them in directly
          await handleFinalSubmit(e);
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (data.success) {
        // Request Location Access (Mock/Simulated)
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => console.log('Location accessed', position),
            (err) => console.log('Location denied', err)
          );
        }
        
        // Push notifications request (Simulated)
        if ('Notification' in window) {
          Notification.requestPermission();
        }

        router.push('/menu'); // Redirect to menu after login
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to log in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '100px', background: 'var(--black)' }}>
      <div style={{ width: '100%', maxWidth: '450px', padding: '20px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--cream)', fontSize: '2.5rem' }}>
            Red <span style={{ color: 'var(--red-500)' }}>Chilli</span>
          </h1>
          <p style={{ color: 'var(--gray-400)' }}>Sign in to earn loyalty points!</p>
        </div>

        <div className="brutal-card" style={{ padding: '40px', background: 'var(--gray-950)' }}>
          {error && <div style={{ background: 'var(--red-600)', color: 'white', padding: '10px', marginBottom: '20px', fontWeight: 'bold' }}>{error}</div>}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px', fontWeight: 'bold' }}>Phone Number</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <span style={{ padding: '14px', background: 'var(--gray-900)', border: '2px solid var(--gray-700)', color: 'white' }}>+91</span>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Enter phone number" 
                    style={{ flex: 1, padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none' }} 
                  />
                </div>
              </div>
              <button type="submit" disabled={loading} className="brutal-btn" style={{ width: '100%', padding: '14px' }}>
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp}>
              {successMessage && <p style={{ color: '#4ade80', fontSize: '0.9rem', marginBottom: '15px', textAlign: 'center' }}>{successMessage}</p>}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px', fontWeight: 'bold' }}>Enter OTP</label>
                <input 
                  type="text" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit code" 
                  style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none', textAlign: 'center', letterSpacing: '5px', fontSize: '1.2rem' }} 
                />
              </div>
              <button type="submit" disabled={loading} className="brutal-btn" style={{ width: '100%', padding: '14px' }}>
                {loading ? 'Verifying...' : 'Verify'}
              </button>
              <button type="button" onClick={() => setStep('phone')} style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--gray-500)', marginTop: '15px', cursor: 'pointer' }}>
                Change Phone Number
              </button>
            </form>
          )}

          {step === 'details' && (
            <form onSubmit={handleFinalSubmit}>
              <p style={{ color: 'var(--gold)', marginBottom: '20px', fontWeight: 'bold', textAlign: 'center' }}>🎉 Phone Verified!</p>
              
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px', fontWeight: 'bold' }}>Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your Name" 
                  style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none' }} 
                />
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: 'var(--gray-400)', marginBottom: '8px', fontWeight: 'bold' }}>Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Email (for receipts & offers)" 
                  style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none' }} 
                />
              </div>
              
              <button type="submit" disabled={loading} className="brutal-btn" style={{ width: '100%', padding: '14px' }}>
                {loading ? 'Creating Profile...' : 'Complete & Login'}
              </button>
            </form>
          )}

        </div>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link href="/" style={{ color: 'var(--gray-500)', textDecoration: 'underline' }}>Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
