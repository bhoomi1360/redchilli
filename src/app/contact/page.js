'use client';

import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import styles from './Contact.module.css';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const googleMapsUrl = 'https://www.google.com/maps/dir/?api=1&destination=28.6692,77.0920&destination_place_id=Paschim+Vihar+Delhi';
  const mapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5!2d77.0920!3d28.6692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQwJzA5LjEiTiA3N8KwMDUnMzEuMiJF!5e0!3m2!1sen!2sin!4v1234567890';

  return (
    <div className={styles.contactPage} id="contact-page">
      <div className={styles.contactContainer}>
        <SectionTitle
          subtitle="Get In Touch"
          title="Contact"
          titleHighlight="Us"
          description="We'd love to hear from you. Reach out for reservations, catering, or any queries."
        />

        {/* Contact Info Cards */}
        <div className={styles.contactCards} id="contact-cards">
          <div className={styles.contactCard}>
            <div className={styles.contactCardIcon}>📍</div>
            <h3 className={styles.contactCardTitle}>Our Address</h3>
            <p className={styles.contactCardText}>
              G 12, Opposite Radisson Hotel and Pushkar Enclave,<br />
              Outer Ring Road, Paschim Vihar,<br />
              Delhi - 110063
            </p>
          </div>
          <div className={styles.contactCard}>
            <div className={styles.contactCardIcon}>🕐</div>
            <h3 className={styles.contactCardTitle}>Opening Hours</h3>
            <p className={styles.contactCardText}>
              Monday – Sunday<br />
              11:00 AM – 12:00 AM<br />
              <strong style={{ color: 'var(--red-500)' }}>Open Now</strong>
            </p>
          </div>
          <div className={styles.contactCard}>
            <div className={styles.contactCardIcon}>📞</div>
            <h3 className={styles.contactCardTitle}>Phone</h3>
            <p className={styles.contactCardText}>
              +91 9876543210<br />
              info@redchilli.com<br />
              <em style={{ color: 'var(--gray-500)', fontSize: '0.8rem' }}>For reservations & enquiries</em>
            </p>
          </div>
        </div>

        {/* Map + Contact Form */}
        <div className={styles.contactGrid}>
          {/* Map Section */}
          <div className={styles.mapSection} id="map-section">
            <div className={styles.mapWrapper}>
              <iframe
                src={mapEmbedUrl}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Red Chilli Restaurant Location"
              />
            </div>
            <div className={styles.mapActions}>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsBtn}
                id="get-directions-btn"
              >
                📍 Get Directions
              </a>
              <a
                href="tel:+919876543210"
                className={styles.callBtn}
                id="call-now-btn"
              >
                📞 Call Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.formSection}>
            <h3 className={styles.formTitle}>Send us a message</h3>
            <form onSubmit={handleSubmit} id="contact-form">
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  className={styles.formInput}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  className={styles.formInput}
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-phone">Phone Number</label>
                <input
                  type="tel"
                  id="contact-phone"
                  className={styles.formInput}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className={`${styles.formInput} ${styles.formTextarea}`}
                  placeholder="Write your message here..."
                  required
                />
              </div>
              <button type="submit" className={styles.formSubmitBtn} id="submit-contact-btn">
                {formSubmitted ? '✓ Message Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
