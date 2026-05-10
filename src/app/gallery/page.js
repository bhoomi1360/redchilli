'use client';

import { useState } from 'react';
import Image from 'next/image';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import styles from './Gallery.module.css';

const galleryItems = [
  { src: '/images/hero-bg.png', caption: 'Restaurant Ambience', sub: 'Warm & inviting interiors', tall: true },
  { src: '/images/butter-chicken.png', caption: 'Butter Chicken', sub: 'Our signature creamy delight' },
  { src: '/images/biryani.png', caption: 'Chicken Biryani', sub: 'Fragrant & flavorful' },
  { src: '/images/paneer-tikka.png', caption: 'Paneer Tikka', sub: 'Chargrilled perfection' },
  { src: '/images/noodles.png', caption: 'Hakka Noodles', sub: 'Indo-Chinese favorite', wide: true },
  { src: '/images/specialty-dishes.png', caption: 'Our Specialties', sub: 'A spread of our best dishes', tall: true },
  { src: '/images/butter-chicken.png', caption: 'Chef\'s Special', sub: 'Crafted with passion' },
  { src: '/images/biryani.png', caption: 'Royal Feast', sub: 'Fit for royalty' },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className={styles.galleryPage} id="gallery-page">
      <div className={styles.galleryContainer}>
        <SectionTitle
          subtitle="Our Gallery"
          title="A Feast For"
          titleHighlight="Your Eyes"
          description="Take a visual tour of our restaurant, our food, and the experiences we create."
        />

        <div className={styles.galleryGrid} id="gallery-grid">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`${styles.galleryItem} ${item.tall ? styles.tall : ''} ${item.wide ? styles.wide : ''}`}
              onClick={() => setLightbox(item)}
            >
              <div className={styles.galleryImageWrapper}>
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className={styles.galleryImage}
                />
              </div>
              <div className={styles.galleryOverlay}>
                <div className={styles.galleryCaption}>
                  {item.caption}
                  <span className={styles.galleryCaptionSub}>{item.sub}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(null)} aria-label="Close lightbox">✕</button>
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.caption} className={styles.lightboxImage} />
          </div>
          <p className={styles.lightboxCaption}>{lightbox.caption}</p>
        </div>
      )}
    </div>
  );
}
