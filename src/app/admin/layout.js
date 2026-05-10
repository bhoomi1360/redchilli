'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Admin.module.css';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Hide main navbar/footer
    const mainNav = document.getElementById('main-navbar');
    const mainFooter = document.getElementById('main-footer');
    if (mainNav) mainNav.style.display = 'none';
    if (mainFooter) mainFooter.style.display = 'none';

    return () => {
      if (mainNav) mainNav.style.display = '';
      if (mainFooter) mainFooter.style.display = '';
    };
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  if (!mounted) return null;

  if (isLoginPage) {
    return <div style={{ background: 'var(--gray-950)', minHeight: '100vh' }}>{children}</div>;
  }

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          Red <span className={styles.brandRed}>Chilli</span> Admin
        </div>
        <nav className={styles.navLinks}>
          <Link href="/admin" className={`${styles.navLink} ${pathname === '/admin' ? styles.active : ''}`}>
            📊 Dashboard
          </Link>
          <Link href="/admin/orders" className={`${styles.navLink} ${pathname.includes('/admin/orders') ? styles.active : ''}`}>
            📦 Orders
          </Link>
          <Link href="/admin/bookings" className={`${styles.navLink} ${pathname.includes('/admin/bookings') ? styles.active : ''}`}>
            📅 Table Bookings
          </Link>
          <Link href="/admin/coupons" className={`${styles.navLink} ${pathname.includes('/admin/coupons') ? styles.active : ''}`}>
            🎟️ Coupons
          </Link>
          <Link href="/admin/menu" className={`${styles.navLink} ${pathname.includes('/admin/menu') ? styles.active : ''}`}>
            🍔 Menu Management
          </Link>
        </nav>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Log Out
        </button>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
