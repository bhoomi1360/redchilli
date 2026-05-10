// Global persistent mock store for local development without MongoDB.
// In Next.js, standard let variables inside API routes reset frequently.
// Using a global symbol ensures they persist across hot reloads.

if (!global.mockStore) {
  global.mockStore = {
    orders: [],
    bookings: [],
    coupons: [
      { _id: 'mock_coupon_1', code: 'CHILLI10', discountType: 'percent', discountValue: 10, minOrderValue: 500, isActive: true },
      { _id: 'mock_coupon_2', code: 'FLAT50', discountType: 'fixed', discountValue: 50, minOrderValue: 300, isActive: true },
    ],
    users: [
      {
        _id: 'mock_user_1',
        name: 'Demo User',
        phone: '1234567890',
        email: 'demo@redchilli.com',
        loyaltyPoints: 150,
        favorites: [],
        createdAt: new Date().toISOString()
      }
    ],
    otps: []
  };
}

// Defensive initialization to handle cases where hot reloading might have left a partial global.mockStore
if (!global.mockStore.orders) global.mockStore.orders = [];
if (!global.mockStore.bookings) global.mockStore.bookings = [];
if (!global.mockStore.coupons) global.mockStore.coupons = [];
if (!global.mockStore.users) global.mockStore.users = [];
if (!global.mockStore.otps) global.mockStore.otps = [];

export const mockStore = global.mockStore;
