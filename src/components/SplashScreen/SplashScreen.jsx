'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Splash.module.css';

export default function SplashScreen() {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    // Only show splash on initial load for Home page
    if (pathname === '/') {
      const hasLoaded = sessionStorage.getItem('splash_shown');
      if (!hasLoaded) {
        const timer = setTimeout(() => {
          setLoading(false);
          sessionStorage.setItem('splash_shown', 'true');
        }, 2000);
        return () => clearTimeout(timer);
      } else {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className={styles.splashScreen}>
      <div className={styles.splashContent}>
        <div className={styles.logoContainer}>
          <span className={styles.logoIcon}>🌶️</span>
        </div>
        <h1 className={styles.title}>
          Red <span className={styles.titleRed}>Chilli</span>
        </h1>
        <div className={styles.loader}></div>
      </div>
    </div>
  );
}
