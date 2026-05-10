'use client';

import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import FloatingActions from '@/components/FloatingActions/FloatingActions';
import SplashScreen from '@/components/SplashScreen/SplashScreen';

export default function ClientLayout({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <SplashScreen />
        <Navbar />
        <main style={{ paddingTop: 'var(--nav-height)' }}>
          {children}
        </main>
        <FloatingActions />
        <Footer />
      </CartProvider>
    </AuthProvider>
  );
}
