'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import styles from './Cart.module.css';

export default function CartPage() {
  const { items, incrementQty, decrementQty, removeFromCart, clearCart, cartTotal, cartCount, addToCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const { user, refreshUser } = useAuth();
  const [useLoyalty, setUseLoyalty] = useState(false);
  const [orderType, setOrderType] = useState('Takeaway');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  
  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState('');
  
  // Recommendations State
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        const res = await fetch('/api/menu');
        const json = await res.json();
        if (json.success) {
          const cartIds = items.map(i => i.id);
          // Filter items not in cart
          const available = json.data.filter(item => !cartIds.includes(item._id || item.id));
          // Shuffle and pick 3
          const shuffled = available.sort(() => 0.5 - Math.random()).slice(0, 3);
          setRecommendations(shuffled);
        }
      } catch (err) {
        console.error('Failed to fetch recommendations', err);
      }
    }
    fetchRecommendations();
  }, [items]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const applyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setCouponLoading(true);
    setCouponError('');
    
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, cartTotal }),
      });
      const data = await res.json();
      
      if (data.success) {
        setAppliedCoupon(data.data);
      } else {
        setCouponError(data.error || 'Failed to apply coupon');
      }
    } catch (err) {
      setCouponError('Something went wrong checking the coupon.');
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
      const subTotal = cartTotal;
      const taxableAmount = Math.max(0, subTotal - discountAmount);
      const taxAmount = Math.round(taxableAmount * 0.05);
      const totalAmount = taxableAmount + taxAmount;

      const orderData = {
        customerName: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
        subTotal,
        discountAmount,
        couponCode: appliedCoupon ? appliedCoupon.code : null,
        taxAmount,
        totalAmount,
        orderType,
        paymentMethod,
        loyaltyUsed: loyaltyDiscount,
        pointsEarned
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (data.success) {
        setOrderPlaced(true);
        clearCart();
      } else {
        alert('Failed to place order: ' + data.error);
      }
    } catch (err) {
      alert('An error occurred while placing the order.');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className={styles.cartPage}>
        <div className={styles.successOverlay}>
          <div className={`brutal-card ${styles.successModal}`} style={{ border: '4px solid var(--black)', boxShadow: '8px 8px 0px var(--red-500)' }}>
            <span className={styles.successIcon}>🎉</span>
            <h2 className={styles.successTitle} style={{ fontFamily: 'var(--font-heading)' }}>Order Placed!</h2>
            <p className={styles.successDesc}>
              Thank you for your order! Your delicious food is being prepared with love and care. 
              Estimated delivery time is <strong>30-45 minutes</strong>.
            </p>
            <Link href="/track" className="brutal-btn" style={{ padding: '14px 30px', display: 'inline-block', marginTop: '20px' }}>
              Track Order
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.cartPage} id="cart-page">
        <div className={styles.cartContainer}>
          <div className="brutal-card" style={{ padding: '60px', textAlign: 'center' }}>
            <span className={styles.emptyIcon}>🛒</span>
            <h2 className={styles.emptyTitle} style={{ fontFamily: 'var(--font-heading)' }}>Your cart is empty</h2>
            <p className={styles.emptyDesc}>Looks like you haven't added any items yet. Browse our menu to find something delicious!</p>
            <Link href="/menu" className="brutal-btn" style={{ display: 'inline-flex', padding: '16px 32px', marginTop: '20px' }}>
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  
  // Loyalty calculation (1 point = 1 rupee discount for simplicity)
  const loyaltyDiscount = useLoyalty && user ? Math.min(user.loyaltyPoints, cartTotal - discountAmount) : 0;
  
  const taxableAmount = Math.max(0, cartTotal - discountAmount - loyaltyDiscount);
  const taxAmount = Math.round(taxableAmount * 0.05);
  const finalTotal = taxableAmount + taxAmount;
  
  // Earned points (+10% of final amount)
  const pointsEarned = Math.floor(finalTotal * 0.1);

  return (
    <div className={styles.cartPage} id="cart-page">
      <div className={styles.cartContainer}>
        <SectionTitle
          subtitle="Your Order"
          title="Shopping Cart"
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }} className="cart-layout-grid">
          {/* Cart Items */}
          <div className="brutal-card" style={{ padding: '24px' }}>
            <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)', borderBottom: '3px solid var(--black)', paddingBottom: '10px', marginBottom: '20px' }}>Selected Items</h3>
            {items.map((item) => (
              <div key={item.id} className={styles.cartItem} id={`cart-item-${item.id}`} style={{ background: 'var(--gray-950)', border: '2px solid var(--black)', padding: '10px', marginBottom: '15px' }}>
                <div className={styles.cartItemImage}>
                  <Image src={item.image} alt={item.name} fill sizes="80px" style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.cartItemInfo}>
                  <h3 className={styles.cartItemName} style={{ fontFamily: 'var(--font-heading)' }}>{item.name}</h3>
                  <p className={styles.cartItemPrice}>₹{item.price} each</p>
                </div>
                <div className={styles.cartItemControls} style={{ background: 'var(--black)', border: '2px solid var(--gray-700)' }}>
                  <button className={styles.qtyButton} type="button" onClick={() => decrementQty(item.id)}>−</button>
                  <span className={styles.qty} style={{ color: 'var(--white)' }}>{item.quantity}</span>
                  <button className={styles.qtyButton} type="button" onClick={() => incrementQty(item.id)}>+</button>
                </div>
                <span className={styles.cartItemTotal}>₹{item.price * item.quantity}</span>
                <button className={styles.removeButton} style={{ background: 'var(--red-500)', color: 'var(--white)' }} type="button" onClick={() => removeFromCart(item.id)}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Form & Order Summary */}
          <div>
            <form onSubmit={handlePlaceOrder} className="brutal-card" style={{ padding: '24px' }}>
              <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)' }}>Delivery Details</h3>
              
              <div style={{ marginBottom: '16px' }}>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Full Name" style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none' }} />
              </div>
              <div style={{ marginBottom: '16px' }}>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none' }} />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <textarea required name="address" value={formData.address} onChange={handleInputChange} placeholder="Complete Delivery Address" style={{ width: '100%', padding: '14px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', minHeight: '80px', outline: 'none' }} />
              </div>

              {/* Order Type Selection */}
              <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)', marginTop: '24px' }}>Order Type</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '24px' }}>
                <button type="button" onClick={() => setOrderType('Takeaway')} style={{ padding: '12px', background: orderType === 'Takeaway' ? 'var(--red-600)' : 'var(--black)', color: 'white', border: `2px solid ${orderType === 'Takeaway' ? 'var(--red-600)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                  🛍️ Takeaway
                </button>
                <button type="button" onClick={() => setOrderType('Dine-in')} style={{ padding: '12px', background: orderType === 'Dine-in' ? 'var(--red-600)' : 'var(--black)', color: 'white', border: `2px solid ${orderType === 'Dine-in' ? 'var(--red-600)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                  🍽️ Dine-in
                </button>
              </div>

              {/* Payment Method Selection */}
              <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)', marginTop: '24px' }}>Payment Method</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '24px' }}>
                <button type="button" onClick={() => setPaymentMethod('UPI')} style={{ padding: '12px 0', background: paymentMethod === 'UPI' ? 'var(--gold)' : 'var(--black)', color: paymentMethod === 'UPI' ? 'var(--black)' : 'white', border: `2px solid ${paymentMethod === 'UPI' ? 'var(--gold)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}>
                  UPI
                </button>
                <button type="button" onClick={() => setPaymentMethod('Card')} style={{ padding: '12px 0', background: paymentMethod === 'Card' ? 'var(--gold)' : 'var(--black)', color: paymentMethod === 'Card' ? 'var(--black)' : 'white', border: `2px solid ${paymentMethod === 'Card' ? 'var(--gold)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}>
                  Card
                </button>
                <button type="button" onClick={() => setPaymentMethod('Cash')} style={{ padding: '12px 0', background: paymentMethod === 'Cash' ? 'var(--gold)' : 'var(--black)', color: paymentMethod === 'Cash' ? 'var(--black)' : 'white', border: `2px solid ${paymentMethod === 'Cash' ? 'var(--gold)' : 'var(--gray-700)'}`, fontWeight: 'bold', cursor: 'pointer' }}>
                  Cash
                </button>
              </div>

              {/* Promo Code Section */}
              <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)', marginTop: '24px' }}>Promo Code</h3>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                {appliedCoupon ? (
                  <div style={{ flex: 1, padding: '12px', background: 'var(--black)', border: '2px dashed var(--gold)', color: 'var(--gold)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold' }}>{appliedCoupon.message}</span>
                    <button type="button" onClick={removeCoupon} style={{ background: 'none', color: 'var(--red-500)', fontWeight: 'bold' }}>Remove</button>
                  </div>
                ) : (
                  <>
                    <input 
                      type="text" 
                      value={couponCode} 
                      onChange={(e) => setCouponCode(e.target.value)} 
                      placeholder="Enter code" 
                      style={{ flex: 1, padding: '12px', border: '2px solid var(--gray-700)', background: 'var(--black)', color: 'white', outline: 'none', textTransform: 'uppercase' }} 
                    />
                    <button type="button" onClick={applyCoupon} disabled={couponLoading} style={{ background: 'var(--red-500)', color: 'white', padding: '0 20px', border: '2px solid var(--black)', fontWeight: 'bold', cursor: 'pointer' }}>
                      {couponLoading ? '...' : 'Apply'}
                    </button>
                  </>
                )}
              </div>
              {couponError && <p style={{ color: 'var(--red-500)', fontSize: '0.9rem', marginBottom: '16px' }}>{couponError}</p>}

              <h3 className={styles.summaryTitle} style={{ fontFamily: 'var(--font-heading)', marginTop: '24px', borderBottom: '3px solid var(--black)', paddingBottom: '10px' }}>Order Summary</h3>
              
              <div className={styles.summaryRow}>
                <span>Items ({cartCount})</span>
                <span>₹{cartTotal}</span>
              </div>
              
              {appliedCoupon && (
                <div className={styles.summaryRow} style={{ color: 'var(--gold)' }}>
                  <span>Discount ({appliedCoupon.code})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              {user && (
                <>
                  <div style={{ background: 'var(--black)', padding: '10px', borderRadius: '4px', border: '1px solid var(--gray-700)', marginTop: '10px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--gold)' }}>🌟 Loyalty Points: <strong>{user.loyaltyPoints}</strong></span>
                    {user.loyaltyPoints > 0 && (
                      <label style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                        <input type="checkbox" checked={useLoyalty} onChange={(e) => setUseLoyalty(e.target.checked)} />
                        Use Points (-₹{Math.min(user.loyaltyPoints, cartTotal - discountAmount)})
                      </label>
                    )}
                  </div>
                  {useLoyalty && (
                    <div className={styles.summaryRow} style={{ color: 'var(--gold)' }}>
                      <span>Loyalty Discount</span>
                      <span>-₹{loyaltyDiscount}</span>
                    </div>
                  )}
                </>
              )}

              <div className={styles.summaryRow}>
                <span>Delivery</span>
                <span style={{ color: 'var(--red-500)', fontWeight: 600 }}>FREE</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Taxes (5%)</span>
                <span>₹{taxAmount}</span>
              </div>
              
              <div className={`${styles.summaryRow} ${styles.summaryRowTotal}`} style={{ borderTop: '3px solid var(--black)', paddingTop: '15px', marginTop: '15px' }}>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 900 }}>Total</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--red-500)' }}>₹{finalTotal}</span>
              </div>

              {user && (
                <p style={{ textAlign: 'center', color: '#4ade80', fontSize: '0.9rem', marginTop: '10px', fontWeight: 'bold' }}>
                  You will earn {pointsEarned} loyalty points! ✨
                </p>
              )}
              
              <button type="submit" disabled={loading} className="brutal-btn" style={{ width: '100%', padding: '16px', fontSize: '1.2rem', marginTop: '20px' }}>
                {loading ? 'Processing...' : `Place Order — ₹${finalTotal}`}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Recommendations Slider */}
      {recommendations.length > 0 && (
        <div style={{ marginTop: '60px' }}>
          <SectionTitle
            subtitle="Craving more?"
            title="You May"
            titleHighlight="Also Like"
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '30px' }}>
            {recommendations.map(item => (
              <div key={item._id || item.id} className="brutal-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ position: 'relative', height: '180px', width: '100%', borderRadius: '8px', overflow: 'hidden', border: '2px solid var(--black)' }}>
                  <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h3>
                  <p style={{ color: 'var(--red-500)', fontWeight: 'bold' }}>₹{item.price}</p>
                </div>
                <button 
                  onClick={() => addToCart({ ...item, id: item._id || item.id })}
                  className="brutal-btn" style={{ padding: '10px', fontSize: '0.9rem', marginTop: 'auto' }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <style jsx>{`
        @media (max-width: 768px) {
          .cart-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
