'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import MenuCard from '@/components/MenuCard/MenuCard';
import { featuredItems } from '@/data/menuData';
import styles from './page.module.css';

const specialties = [
  { icon: '🍛', name: 'North Indian', desc: 'Authentic flavors from the heart of India — rich curries, fresh naan, and aromatic biryanis.' },
  { icon: '🥡', name: 'Indo-Chinese', desc: 'The perfect fusion of Indian spices and Chinese cooking techniques — bold and fiery.' },
  { icon: '🍢', name: 'Tandoori Specials', desc: 'Clay oven delicacies — smoky, charred, and bursting with marinated goodness.' },
];

const whyChooseUs = [
  { icon: '🧼', title: 'Hygienic Food', desc: 'We follow the highest standards of cleanliness and food safety.' },
  { icon: '💰', title: 'Affordable Pricing', desc: 'Premium quality food at prices that won\'t burn a hole in your pocket.' },
  { icon: '⚡', title: 'Fast Service', desc: 'Quick preparation and prompt service so you never have to wait too long.' },
];

const reviews = [
  { text: "Best chilli chicken in Paschim Vihar 🔥 My go-to place every weekend.", author: "Rahul Verma", rating: "⭐⭐⭐⭐⭐" },
  { text: "Affordable, tasty, and generous portions. The butter chicken is out of this world!", author: "Priya Sharma", rating: "⭐⭐⭐⭐⭐" },
  { text: "Love the tandoori specials here. Great place for a family dinner.", author: "Amit Kumar", rating: "⭐⭐⭐⭐" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero} id="hero-section">
        
        {/* Left Side: Brutalist Content */}
        <div className={styles.heroContent}>
          <span className={styles.heroChilli}>🌶️</span>
          <h1 className={styles.heroTitle}>
            Red <span className={styles.heroTitleRed}>Chilli</span>
          </h1>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <p className={styles.heroTagline}>Spice Up Your Taste Buds</p>
            {/* SVG Scribble Underline */}
            <svg style={{ position: 'absolute', bottom: '20px', left: '-10px', width: '110%', height: '30px', zIndex: -1, transform: 'rotate(2deg)' }} viewBox="0 0 200 30" preserveAspectRatio="none">
              <path d="M5,25 Q40,5 100,20 T195,15" fill="none" stroke="var(--red-500)" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
          <br/>
          <Link href="/menu" className={styles.heroCta} id="explore-menu-cta">
            Explore Menu
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Right Side: Brutalist Image Frame */}
        <div className={styles.heroBg}>
          <Image
            src="/images/hero-bg.png"
            alt="Red Chilli Restaurant interior with Indian cuisine"
            fill
            className={styles.heroImage}
            preload="true"
          />
        </div>

        <div className={styles.heroScroll}>
          Scroll to explore
          <span className={styles.heroScrollIcon}>↓</span>
        </div>
      </section>

      {/* Local Identity Section */}
      <section style={{ padding: '60px 24px', background: 'var(--red-600)', color: 'white', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="handwritten rotate-2" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Serving Paschim Vihar Since 2018</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', fontWeight: 500 }}>
            Located near Radisson Hotel & Pushkar Enclave. We are the local favorite for families, students, and everyone who loves a good, hearty meal. 
            Come see why our evening rush is the talk of the town!
          </p>
        </div>
      </section>

      {/* Today's Special */}
      <section style={{ padding: '80px 24px', background: 'var(--gray-900)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }} className="special-container">
          <div style={{ flex: '1', minWidth: '300px' }}>
            <span style={{ background: 'var(--red-500)', color: 'white', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Limited Offer</span>
            <h2 className="handwritten" style={{ fontSize: '3rem', color: 'white', margin: '16px 0' }}>Paneer Tikka Combo</h2>
            <p style={{ color: 'var(--gray-400)', fontSize: '1.1rem', marginBottom: '24px' }}>Get our bestselling smoky Paneer Tikka with 2 Garlic Naans and Mint Chutney for an unbeatable price.</p>
            <div style={{ fontSize: '2rem', color: 'var(--red-500)', fontWeight: 800, marginBottom: '24px' }}>₹199 <span style={{ textDecoration: 'line-through', fontSize: '1.2rem', color: 'var(--gray-500)' }}>₹299</span></div>
            <Link href="/menu" className="asymmetric-border-alt" style={{ display: 'inline-block', background: 'white', color: 'black', padding: '12px 32px', fontWeight: 'bold', textDecoration: 'none' }}>Order Now</Link>
          </div>
          <div style={{ flex: '1', minWidth: '300px', position: 'relative', height: '350px', borderRadius: '20px', overflow: 'hidden' }} className="paper-shadow">
             <Image src="/images/paneer-tikka.png" alt="Paneer Tikka Combo" fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className={styles.specialties} id="specialties-section">
        <SectionTitle subtitle="Our Specialties" title="What We" titleHighlight="Serve Best" />
        <div className={styles.specialtiesGrid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {specialties.map((item, index) => (
            <div className={`${styles.specialtyCard} ${index % 2 !== 0 ? 'rotate-1' : 'rotate-2'}`} key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <span className={styles.specialtyIcon}>{item.icon}</span>
              <h3 className={styles.specialtyName}>{item.name}</h3>
              <p className={styles.specialtyDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '80px 24px', background: 'var(--gradient-dark)' }}>
        <SectionTitle subtitle="Testimonials" title="Customer" titleHighlight="Reviews" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          {reviews.map((review, i) => (
            <div key={i} className="paper-shadow" style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', borderTop: '4px solid var(--red-600)' }}>
              <p style={{ color: 'var(--gray-300)', fontStyle: 'italic', marginBottom: '20px', fontSize: '1.05rem', lineHeight: '1.6' }}>"{review.text}"</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'white', fontWeight: 600 }}>{review.author}</span>
                <span style={{ fontSize: '0.9rem' }}>{review.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Behind the Kitchen & FAQ */}
      <section style={{ padding: '80px 24px', background: 'var(--black)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px' }}>
          <div>
            <h2 className="handwritten" style={{ fontSize: '2.5rem', color: 'var(--red-500)', marginBottom: '24px' }}>Behind the Kitchen</h2>
            <p style={{ color: 'var(--gray-400)', lineHeight: '1.8', marginBottom: '16px' }}>At Red Chilli, we believe that great food starts with great ingredients. Every morning, our chefs handpick the freshest produce and spices from local markets.</p>
            <p style={{ color: 'var(--gray-400)', lineHeight: '1.8' }}>Hygiene is our top priority. Our kitchen is regularly sanitized, and our staff follows strict safety protocols to ensure that every meal you receive is not just delicious, but perfectly safe.</p>
          </div>
          <div>
            <h2 className="handwritten" style={{ fontSize: '2.5rem', color: 'var(--red-500)', marginBottom: '24px' }}>FAQ</h2>
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px' }}>Do you offer home delivery?</h4>
              <p style={{ color: 'var(--gray-400)' }}>Yes, we deliver within a 5km radius of Paschim Vihar. Delivery is free for orders over ₹500.</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px' }}>Is parking available?</h4>
              <p style={{ color: 'var(--gray-400)' }}>Yes, ample street parking is available near the restaurant.</p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ color: 'white', fontSize: '1.1rem', marginBottom: '8px' }}>Do you accept UPI/Cards?</h4>
              <p style={{ color: 'var(--gray-400)' }}>We accept all major credit/debit cards, UPI, and cash payments.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
