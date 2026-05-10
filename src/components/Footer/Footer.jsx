import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="main-footer">
      <div className={styles.footerGrid}>
        {/* Brand */}
        <div className={styles.footerBrand}>
          <div className={styles.footerLogo}>
            <span>🌶️</span>
            <span>Red <span className={styles.footerLogoRed}>Chilli</span></span>
          </div>
          <p className={styles.footerDesc}>
            A vibrant dining destination known for its rich flavors and warm hospitality. 
            Serving the finest North Indian and Indo-Chinese cuisine since 2018.
          </p>
          <div className={styles.footerSocials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
              📸
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
              👤
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
              🐦
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube">
              ▶️
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.footerColumn}>
          <h3>Quick Links</h3>
          <div className={styles.footerLinks}>
            <Link href="/" className={styles.footerLink}>→ Home</Link>
            <Link href="/menu" className={styles.footerLink}>→ Our Menu</Link>
            <Link href="/about" className={styles.footerLink}>→ About Us</Link>
            <Link href="/gallery" className={styles.footerLink}>→ Gallery</Link>
            <Link href="/contact" className={styles.footerLink}>→ Contact Us</Link>
          </div>
        </div>

        {/* Opening Hours */}
        <div className={styles.footerColumn}>
          <h3>Opening Hours</h3>
          <div className={styles.footerLinks}>
            <span className={styles.footerLink}>Mon - Fri: 11 AM – 12 AM</span>
            <span className={styles.footerLink}>Saturday: 11 AM – 12 AM</span>
            <span className={styles.footerLink}>Sunday: 11 AM – 12 AM</span>
            <span className={styles.footerLink} style={{ color: 'var(--red-500)', fontWeight: 600 }}>
              Open Now ●
            </span>
          </div>
        </div>

        {/* Contact */}
        <div className={styles.footerColumn}>
          <h3>Contact Us</h3>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>📍</span>
            <span>G 12, Opposite Radisson Hotel and Pushkar Enclave, Outer Ring Road, Paschim Vihar, Delhi - 110063</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>📞</span>
            <span>+91 9876543210</span>
          </div>
          <div className={styles.contactItem}>
            <span className={styles.contactIcon}>✉️</span>
            <span>info@redchilli.com</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.footerBottom}>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} <span className={styles.copyrightRed}>Red Chilli Restaurant</span>. All rights reserved.
        </p>
        <div className={styles.footerBottomLinks}>
          <Link href="/contact" className={styles.footerBottomLink}>Privacy Policy</Link>
          <Link href="/contact" className={styles.footerBottomLink}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
