import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Booking from '@/models/Booking';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_for_redchilli_admin_panel';

async function verifyAuth(req) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(JWT_SECRET));
    return true;
  } catch (err) {
    return false;
  }
}

export async function GET(req) {
  try {
    const isAuth = await verifyAuth(req);
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    let allOrders = [];
    let allBookings = [];
    
    if (db) {
      allOrders = await Order.find({});
      allBookings = await Booking.find({});
    } else {
      const { mockStore } = await import('@/lib/mockStore');
      allOrders = mockStore.orders;
      allBookings = mockStore.bookings;
    }

    // Get today's start and end date
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    
    // Calculate stats
    let totalOrdersToday = 0;
    let revenueToday = 0;
    let pendingOrders = 0;
    let pendingBookings = 0;
    let totalBookingsToday = 0;
    
    // New metrics
    let monthlyRevenue = 0;
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const hourlyDistribution = new Array(24).fill(0);

    const itemCounts = {};

    allOrders.forEach(order => {
      const orderDate = new Date(order.createdAt);
      
      if (order.status === 'Pending' || order.status === 'Preparing') {
        pendingOrders++;
      }

      if (orderDate >= startOfDay && orderDate <= endOfDay) {
        totalOrdersToday++;
        revenueToday += order.totalAmount;
      }
      
      // Monthly Revenue
      if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
        monthlyRevenue += order.totalAmount;
      }

      // Hourly Distribution for Peak Time
      hourlyDistribution[orderDate.getHours()]++;

      // Aggregate Items
      if (order.items) {
        order.items.forEach(item => {
          if (itemCounts[item.name]) {
            itemCounts[item.name] += item.quantity;
          } else {
            itemCounts[item.name] = item.quantity;
          }
        });
      }
    });

    allBookings.forEach(booking => {
      const bDate = new Date(booking.createdAt);
      if (booking.status === 'Pending') pendingBookings++;
      if (bDate >= startOfDay && bDate <= endOfDay) totalBookingsToday++;
    });

    // Sort Top Items
    const topItems = Object.keys(itemCounts)
      .map(name => ({ name, count: itemCounts[name] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5
      
    // Calculate Peak Time
    let peakHour = 0;
    let maxOrdersInHour = 0;
    hourlyDistribution.forEach((count, hour) => {
      if (count > maxOrdersInHour) {
        maxOrdersInHour = count;
        peakHour = hour;
      }
    });
    
    // Format peak hour like "7:00 PM - 8:00 PM"
    const formatHour = (h) => {
      const ampm = h >= 12 ? 'PM' : 'AM';
      const formatted = h % 12 || 12;
      return `${formatted}:00 ${ampm}`;
    };
    const peakOrderTime = maxOrdersInHour > 0 ? `${formatHour(peakHour)} - ${formatHour((peakHour + 1) % 24)}` : 'N/A';

    // Group orders by date for chart (last 7 days)
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    const chartData = {
      labels: last7Days,
      orders: new Array(7).fill(0),
      revenue: new Array(7).fill(0),
    };

    allOrders.forEach(order => {
      const dateStr = new Date(order.createdAt).toISOString().split('T')[0];
      const index = last7Days.indexOf(dateStr);
      if (index !== -1) {
        chartData.orders[index]++;
        chartData.revenue[index] += order.totalAmount;
      }
    });

    return NextResponse.json({
      success: true,
      data: {
        totalOrdersToday,
        revenueToday,
        pendingOrders,
        pendingBookings,
        totalBookingsToday,
        topItems,
        chartData,
        monthlyRevenue,
        peakOrderTime,
        hourlyDistribution
      }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
