import styles from './FloatingActions.module.css';

export default function FloatingActions() {
  const phoneNumber = '+919876543210';
  const message = 'Hello, I would like to place an order at Red Chilli Restaurant.';
  const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;

  return (
    <div className={styles.container}>
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`${styles.fabBtn} ${styles.whatsapp}`}
        aria-label="Order via WhatsApp"
        title="Order via WhatsApp"
      >
        💬
      </a>
      <a 
        href={`tel:${phoneNumber}`} 
        className={`${styles.fabBtn} ${styles.call}`}
        aria-label="Call Now"
        title="Call Now"
      >
        📞
      </a>
    </div>
  );
}
